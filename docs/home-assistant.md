# 🏡 Home Assistant Integration Guide

[English](home-assistant.md) | [Deutsch](home-assistant.de.md)

Connect **PlantStack** with **Home Assistant** to display upcoming plant care tasks on your smart-home dashboards, send mobile notifications, trigger care actions from physical Zigbee buttons or NFC tags, and automate watering detection.

---

## 📑 Table of Contents

- [1. What Works Today (Capabilities & Limits)](#1-what-works-today-capabilities--limits)
- [2. Prerequisites & Authentication](#2-prerequisites--authentication)
- [3. Finding Your Plant IDs (UUIDs)](#3-finding-your-plant-ids-uuids)
- [4. Reading Data: PlantStack → Home Assistant](#4-reading-data-plantstack--home-assistant)
  - [4.1 Overdue Plants Counter & List](#41-overdue-plants-counter--list)
  - [4.2 Tracking a Single Plant or Outdoor Frost Warnings](#42-tracking-a-single-plant-or-outdoor-frost-warnings)
  - [4.3 Dashboard Card: Daily Watering List](#43-dashboard-card-daily-watering-list)
- [5. Triggering Actions: Home Assistant → PlantStack](#5-triggering-actions-home-assistant--plantstack)
  - [5.1 Setting Up `rest_command` Actions](#51-setting-up-rest_command-actions)
  - [5.2 Dashboard Buttons (Water, Snooze, Fertilize)](#52-dashboard-buttons-water-snooze-fertilize)
- [6. Practical Automation Recipes](#6-practical-automation-recipes)
  - [6.1 Morning Push Notification for Due Plants](#61-morning-push-notification-for-due-plants)
  - [6.2 Physical Zigbee Button or NFC Tag to Water Plants](#62-physical-zigbee-button-or-nfc-tag-to-water-plants)
  - [6.3 Smart Workaround: Auto-Watering Detection via Zigbee Soil Moisture Sensor](#63-smart-workaround-auto-watering-detection-via-zigbee-soil-moisture-sensor)
  - [6.4 Frost Warning Alert for Balcony & Outdoor Plants](#64-frost-warning-alert-for-balcony--outdoor-plants)
- [7. Troubleshooting & FAQ](#7-troubleshooting--faq)

---

## 1. What Works Today (Capabilities & Limits)

- **PlantStack → Home Assistant (`GET /api/plants/status`):** ✅ Supported — Read overdue plants & due days (including weather & winter dormancy adjustments).
- **PlantStack → Home Assistant (`GET /api/plants`, `GET /api/plants/<id>`):** ✅ Supported — Read full plant list, frost warnings, or single plant details.
- **Home Assistant → PlantStack (`POST /api/plants/<id>/action`):** ✅ Supported — Log watering, fertilizing, pest/fungus care, pruning, repotting, or +2 day snooze.
- **Home Assistant → PlantStack (`POST /api/plants/batch-action`):** ✅ Supported — Water multiple plants at once.
- **Home Assistant → PlantStack (Live soil moisture `%` in PlantStack UI):** ❌ Not yet implemented — Not stored in the database schema yet.

> **Tip:** Even though PlantStack does not yet display live soil moisture percentages on its own UI cards, you can already use a Zigbee soil moisture sensor in Home Assistant to **automatically mark a plant as watered in PlantStack** whenever moisture rises sharply after watering (see [Recipe 6.3](#63-smart-workaround-auto-watering-detection-via-zigbee-soil-moisture-sensor)).

---

## 2. Prerequisites & Authentication

Check which security mode your PlantStack instance uses (`.env` or `docker-compose.yml`):

### Option A: Open LAN Mode (`PLANTSTACK_API_SECRET=""`)
If you run PlantStack without a password on your trusted private home network, no authentication headers are required. You can omit `headers:` / `X-API-Key` from the Home Assistant examples below.

### Option B: Protected Mode (`PLANTSTACK_API_SECRET` set)
PlantStack separates **read-only status access** from **full/write access**:

1. **Read-Only Status Token (`PLANTSTACK_STATUS_TOKEN`)** — *Recommended for status sensors*
   - Strictly scoped to `GET /api/plants/status`.
   - Accepted via `X-API-Key: <token>`, `Authorization: Bearer <token>`, or `?token=<token>`.
   - **Cannot** read `/api/plants` or trigger `POST` care actions.
2. **Master API Secret (`PLANTSTACK_API_SECRET`)** — *Required for write actions & full plant list*
   - Required for `POST /api/plants/<id>/action`, `POST /api/plants/batch-action`, `GET /api/plants`, and `GET /api/plants/<id>`.
   - Must be sent as an HTTP header (`X-API-Key: <secret>` or `Authorization: Bearer <secret>`). Passing `PLANTSTACK_API_SECRET` in `?token=` URL query parameters is **not** accepted.

Store your credentials in Home Assistant's `secrets.yaml`:
```yaml
# /config/secrets.yaml
plantstack_status_token: "your_readonly_status_token"
plantstack_api_secret: "your_plantstack_api_secret"
```

---

## 3. Finding Your Plant IDs (UUIDs)

To target a specific plant from Home Assistant, you need its UUID (`id`). You can get it directly in the PlantStack UI or via the API:

- **Option 1 — In the Plant Details Card:** Open any plant on the dashboard and click the `ID: ...` chip in the bottom-left footer to copy its UUID with one click.
- **Option 2 — Full Overview & Export in Settings:** Open **Settings → Smart Home & Plant IDs** to view all active plant IDs in one list, copy individual IDs, or export them as **CSV** or **JSON**.
- **Option 3 — Via `curl` / Terminal:**

```bash
# Protected Mode:
curl -H "X-API-Key: YOUR_PLANTSTACK_API_SECRET" http://<PLANTSTACK-IP>:9666/api/plants

# Open LAN Mode:
curl http://<PLANTSTACK-IP>:9666/api/plants
```

If you only need IDs of currently overdue plants, `GET /api/plants/status` also returns each plant's `id`, `name`, `location`, and `waterDueDays`.

---

## 4. Reading Data: PlantStack → Home Assistant

### 4.1 Overdue Plants Counter & List

Add the following to your Home Assistant `configuration.yaml` (replace `<PLANTSTACK-IP>`):

```yaml
rest:
  - resource: "http://<PLANTSTACK-IP>:9666/api/plants/status"
    scan_interval: 300 # Poll every 5 minutes
    headers:
      # Omit headers if running in Open LAN Mode
      X-API-Key: !secret plantstack_status_token
    sensor:
      - name: "PlantStack Overdue Plants"
        unique_id: plantstack_overdue_plants
        value_template: "{{ value_json.count | int(0) }}"
        unit_of_measurement: "plants"
        icon: mdi:watering-can
        json_attributes:
          - overdue
          - status
```

**What `/api/plants/status` returns:**
- `count`: Number of active (non-archived) plants with at least one care task due today or overdue (watering, fertilizing, pest, or fungus care).
- `overdue`: Array of objects `{ id, name, location, waterDueDays }`.
  - `waterDueDays <= 0`: watering is due today (`0`) or overdue (`-1`, `-2`, …).
  - *Note:* If a plant is overdue for fertilizing/pest/fungus care only, it still appears in `overdue` even if `waterDueDays > 0`.
- Automatically reflects PlantStack's **Seasonal Watering Adjustment** and **Open-Meteo weather adjustments**.

### 4.2 Tracking a Single Plant or Outdoor Frost Warnings

You can also poll all active plants (for `frostWarning` / `winterDormancy`) or a single plant's details (note that `GET /api/plants` and `GET /api/plants/<id>` require `plantstack_api_secret` in Protected Mode):

```yaml
rest:
  - resource: "http://<PLANTSTACK-IP>:9666/api/plants"
    scan_interval: 1800 # Poll every 30 minutes
    headers:
      X-API-Key: !secret plantstack_api_secret
    sensor:
      - name: "PlantStack Frost Warning Plants"
        unique_id: plantstack_frost_warning_plants
        value_template: "{{ (value_json | selectattr('frostWarning', 'equalto', true) | list) | length }}"
        unit_of_measurement: "plants"
        icon: mdi:snowflake-alert

  - resource: "http://<PLANTSTACK-IP>:9666/api/plants/YOUR-PLANT-UUID"
    scan_interval: 600
    headers:
      X-API-Key: !secret plantstack_api_secret
    sensor:
      - name: "Monstera Watered Count"
        unique_id: plantstack_monstera_watered_count
        value_template: "{{ value_json.wateredCount | int(0) }}"
        icon: mdi:water-check
        json_attributes:
          - name
          - lastWatered
          - waterInterval
          - lastFertilized
          - lastPruned
          - lastRepotted
```

### 4.3 Dashboard Card: Daily Watering List

Add a **Markdown Card** to any Lovelace dashboard:

```yaml
type: markdown
title: 🌱 Plant Care Queue
content: >
  {% set count = states('sensor.plantstack_overdue_plants') | int(0) %}
  {% if count == 0 %}
    All plants are happy and hydrated. 🌿
  {% else %}
    **{{ count }} plant(s) need attention:**
    {% for p in state_attr('sensor.plantstack_overdue_plants', 'overdue') or [] %}
    - **{{ p.name }}** ({{ p.location }}) — {% if p.waterDueDays < 0 %}{{ p.waterDueDays | abs }}d overdue{% elif p.waterDueDays == 0 %}due today{% else %}fertilizer/care due{% endif %}
    {% endfor %}
  {% endif %}
```

---

## 5. Triggering Actions: Home Assistant → PlantStack

### 5.1 Setting Up `rest_command` Actions

Add these commands to your Home Assistant `configuration.yaml` and reload **RESTful Command** (or restart Home Assistant):

```yaml
rest_command:
  plantstack_care_action:
    url: "http://<PLANTSTACK-IP>:9666/api/plants/{{ plant_id }}/action"
    method: POST
    headers:
      Content-Type: "application/json"
      # Must be PLANTSTACK_API_SECRET (not PLANTSTACK_STATUS_TOKEN).
      # Omit X-API-Key in Open LAN Mode.
      X-API-Key: !secret plantstack_api_secret
    payload: '{"action": "{{ action | default("water") }}"}'

  plantstack_batch_water:
    url: "http://<PLANTSTACK-IP>:9666/api/plants/batch-action"
    method: POST
    headers:
      Content-Type: "application/json"
      X-API-Key: !secret plantstack_api_secret
    payload: '{"action": "water", "plantIds": {{ plant_ids | to_json }}}'
```

**Supported values for `action` on `/api/plants/<id>/action`:**
- `"water"` — Logs a watering (`lastWatered = now`, increments `wateredCount`, creates `WATER` event)
- `"fertilize"` — Logs fertilizing (`lastFertilized = now`, creates `FERTILIZE` event)
- `"bug"` — Logs pest treatment (`lastBug = now`, creates `BUG` event)
- `"fungus"` — Logs fungus treatment (`lastFungus = now`, creates `FUNGUS` event)
- `"prune"` — Logs pruning (`lastPruned = now`, creates `PRUNE` event)
- `"repot"` — Logs repotting (`lastRepotted = now`, creates `REPOT` event)
- `"snooze"` — Postpones watering by **+2 days** without altering historical events

### 5.2 Dashboard Buttons (Water, Snooze, Fertilize)

Create a **Horizontal Stack** or **Button** card on your dashboard:

```yaml
type: horizontal-stack
cards:
  - type: button
    name: Water Monstera
    icon: mdi:watering-can-outline
    tap_action:
      action: perform-action
      perform_action: rest_command.plantstack_care_action
      data:
        plant_id: "YOUR-PLANT-UUID"
        action: "water"

  - type: button
    name: Snooze (+2d)
    icon: mdi:clock-plus-outline
    tap_action:
      action: perform-action
      perform_action: rest_command.plantstack_care_action
      data:
        plant_id: "YOUR-PLANT-UUID"
        action: "snooze"

  - type: button
    name: Fertilize
    icon: mdi:bottle-tonic-plus-outline
    tap_action:
      action: perform-action
      perform_action: rest_command.plantstack_care_action
      data:
        plant_id: "YOUR-PLANT-UUID"
        action: "fertilize"
```

---

## 6. Practical Automation Recipes

### 6.1 Morning Push Notification for Due Plants

Sends a daily summary at `09:00` if at least one plant is overdue:

```yaml
alias: "PlantStack: Morning Care Reminder"
trigger:
  - trigger: time
    at: "09:00:00"
condition:
  - condition: numeric_state
    entity_id: sensor.plantstack_overdue_plants
    above: 0
action:
  - action: notify.mobile_app_your_phone
    data:
      title: "🌱 {{ states('sensor.plantstack_overdue_plants') }} plants need care"
      message: >
        {% for p in state_attr('sensor.plantstack_overdue_plants', 'overdue') or [] %}
        • {{ p.name }} ({{ p.location }}){% if not loop.last %}, {% endif %}
        {% endfor %}
```

### 6.2 Physical Zigbee Button or NFC Tag to Water Plants

Stick an NFC tag onto your watering can (or place a Zigbee button near your plant shelf) to mark **all currently overdue plants** as watered in one press:

```yaml
alias: "PlantStack: Zigbee Button Waters All Due Plants"
trigger:
  - trigger: event
    event_type: zha_event # Or mqtt / tag_scanned for NFC tags
    event_data:
      device_ieee: "00:15:8d:00:01:23:45:67"
      command: "single"
condition:
  - condition: template
    value_template: "{{ (state_attr('sensor.plantstack_overdue_plants', 'overdue') or []) | length > 0 }}"
action:
  - action: rest_command.plantstack_batch_water
    data:
      plant_ids: >
        {{ state_attr('sensor.plantstack_overdue_plants', 'overdue') | map(attribute='id') | list }}
  - action: homeassistant.update_entity
    target:
      entity_id: sensor.plantstack_overdue_plants
```

> **Note:** Calling `homeassistant.update_entity` right after the `rest_command` immediately refreshes your Home Assistant sensor instead of waiting for the next 5-minute `scan_interval`.

### 6.3 Smart Workaround: Auto-Watering Detection via Zigbee Soil Moisture Sensor

If you have a Zigbee soil moisture sensor in a pot, Home Assistant can watch for a sudden moisture spike (when you pour water) and automatically log the watering in PlantStack:

```yaml
alias: "Monstera: Auto-Log Watering from Soil Sensor"
trigger:
  - trigger: numeric_state
    entity_id: sensor.monstera_soil_moisture
    above: 55 # Adjust threshold for your soil type & sensor calibration
condition:
  # Cooldown: avoid triggering twice within 12 hours (43200s)
  - condition: template
    value_template: >
      {% set last = state_attr(this.entity_id, 'last_triggered') %}
      {{ last is none or (now() - last).total_seconds() > 43200 }}
action:
  - action: rest_command.plantstack_care_action
    data:
      plant_id: "YOUR-PLANT-UUID"
      action: "water"
  - action: homeassistant.update_entity
    target:
      entity_id: sensor.plantstack_overdue_plants
```

You can pair this with a second automation that sends a phone alert whenever `sensor.monstera_soil_moisture` drops below `25 %` — giving you sensor-driven alerts while PlantStack keeps your care timeline and stats accurate.

### 6.4 Frost Warning Alert for Balcony & Outdoor Plants

Requires coordinates configured in PlantStack **Settings** and the `PlantStack Frost Warning Plants` sensor from [Section 4.2](#42-tracking-a-single-plant-or-outdoor-frost-warnings):

```yaml
alias: "PlantStack: Outdoor Frost Alert"
trigger:
  - trigger: numeric_state
    entity_id: sensor.plantstack_frost_warning_plants
    above: 0
action:
  - action: notify.mobile_app_your_phone
    data:
      title: "❄️ Frost Warning for Outdoor Plants"
      message: "Check PlantStack — {{ states('sensor.plantstack_frost_warning_plants') }} outdoor/balcony plant(s) have an active frost warning (< 2 °C forecast)."
```

---

## 7. Troubleshooting & FAQ

- **`401 Unauthorized` on `POST /api/plants/<id>/action` or `GET /api/plants`:**
  Make sure you are using `PLANTSTACK_API_SECRET` (not `PLANTSTACK_STATUS_TOKEN`) and sending it as `X-API-Key` or `Authorization: Bearer` header — not in `?token=`.
- **`429 Too Many Requests` (`Retry-After: 60`):**
  PlantStack rate-limits repeated failed authentication attempts (20 per minute per key). Fix the token in `secrets.yaml`, wait 60 seconds, and reload Home Assistant.
- **`403 CSRF check failed`:**
  Does not happen for `rest_command` when `X-API-Key` / `Authorization: Bearer` matches `PLANTSTACK_API_SECRET`, or when no browser `Origin`/`Referer` header is sent. If calling PlantStack from a custom browser panel/iframe on another domain, configure `PLANTSTACK_PUBLIC_ORIGIN` in PlantStack's `.env`.
- **Connection refused from Home Assistant Container:**
  Do not use `localhost` or `127.0.0.1` unless Home Assistant and PlantStack share the same network namespace (`network_mode: host`). Use your host LAN IP (e.g. `192.168.1.50:9666`) or Docker service DNS name.
- **Sensor shows `unknown` right after editing `configuration.yaml`:**
  Restart Home Assistant once after adding `rest:` or `rest_command:` blocks for the first time.
