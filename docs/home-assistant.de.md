# 🏡 Home Assistant Integrations-Anleitung

[English](home-assistant.md) | [Deutsch](home-assistant.de.md)

Verbinde **PlantStack** mit **Home Assistant**, um fällige Pflanzenpflege auf deinen Smart-Home-Dashboards anzuzeigen, Push-Benachrichtigungen aufs Handy zu senden, per Zigbee-Taster oder NFC-Tag zu gießen und Gießvorgänge automatisch über Bodenfeuchtigkeitssensoren zu erkennen.

---

## 📑 Inhaltsverzeichnis

- [1. Was heute schon geht (Funktionsumfang & Grenzen)](#1-was-heute-schon-geht-funktionsumfang--grenzen)
- [2. Voraussetzungen & Authentifizierung](#2-voraussetzungen--authentifizierung)
- [3. Pflanzen-IDs (UUIDs) herausfinden](#3-pflanzen-ids-uuids-herausfinden)
- [4. Daten auslesen: PlantStack → Home Assistant](#4-daten-auslesen-plantstack--home-assistant)
  - [4.1 Zähler & Liste fälliger Pflanzen](#41-zähler--liste-fälliger-pflanzen)
  - [4.2 Einzelne Pflanze oder Frostwarnungen überwachen](#42-einzelne-pflanze-oder-frostwarnungen-überwachen)
  - [4.3 Dashboard-Karte: Tägliche Gießliste](#43-dashboard-karte-tägliche-gießliste)
- [5. Aktionen auslösen: Home Assistant → PlantStack](#5-aktionen-auslösen-home-assistant--plantstack)
  - [5.1 `rest_command` Befehle einrichten](#51-rest_command-befehle-einrichten)
  - [5.2 Dashboard-Buttons (Gießen, Schlummern, Düngen)](#52-dashboard-buttons-gießen-schlummern-düngen)
- [6. Praxis-Beispiele & Automationen](#6-praxis-beispiele--automationen)
  - [6.1 Morgendliche Push-Benachrichtigung bei fälligen Pflanzen](#61-morgendliche-push-benachrichtigung-bei-fälligen-pflanzen)
  - [6.2 Physischer Zigbee-Taster oder NFC-Tag an der Gießkanne](#62-physischer-zigbee-taster-oder-nfc-tag-an-der-gießkanne)
  - [6.3 Smarter Workaround: Auto-Gießerkennung per Zigbee-Bodenfeuchtigkeitssensor](#63-smarter-workaround-auto-gießerkennung-per-zigbee-bodenfeuchtigkeitssensor)
  - [6.4 Frostwarnung für Balkon- & Außenpflanzen](#64-frostwarnung-für-balkon---außenpflanzen)
- [7. Fehlerbehebung & FAQ](#7-fehlerbehebung--faq)

---

## 1. Was heute schon geht (Funktionsumfang & Grenzen)

- **PlantStack → Home Assistant (`GET /api/plants/status`):** ✅ Verfügbar — Fällige Pflanzen & Resttage auslesen (inkl. Wetter- & Winterruhe-Anpassung).
- **PlantStack → Home Assistant (`GET /api/plants`, `GET /api/plants/<id>`):** ✅ Verfügbar — Alle Pflanzen, Frostwarnungen oder Einzel-Details auslesen.
- **Home Assistant → PlantStack (`POST /api/plants/<id>/action`):** ✅ Verfügbar — Gießen, Düngen, Schädlings-/Pilzschutz, Schneiden, Umtopfen oder +2-Tage-Schlummern melden.
- **Home Assistant → PlantStack (`POST /api/plants/batch-action`):** ✅ Verfügbar — Mehrere Pflanzen auf einmal als gegossen markieren.
- **Home Assistant → PlantStack (Live-Bodenfeuchtigkeit `%` in PlantStack anzeigen):** ❌ Noch nicht eingebaut — Aktuell nicht im Datenbank-Schema vorhanden.

> **Tipp:** Auch wenn PlantStack noch keine Live-Sensorwerte (`%`) direkt auf seinen Pflanzenkarten anzeigt, kannst du einen Zigbee-Bodenfeuchtigkeitssensor heute schon clever nutzen: Home Assistant erkennt den Feuchtigkeitsanstieg beim Gießen und meldet den Gießvorgang automatisch an PlantStack (siehe [Rezept 6.3](#63-smarter-workaround-auto-gießerkennung-per-zigbee-bodenfeuchtigkeitssensor)).

---

## 2. Voraussetzungen & Authentifizierung

Prüfe zunächst, in welchem Sicherheitsmodus dein PlantStack läuft (`.env` oder `docker-compose.yml`):

### Variante A: Open LAN Mode (`PLANTSTACK_API_SECRET=""`)
Wenn PlantStack ohne Passwort in deinem privaten Heimnetz läuft, ist keine Authentifizierung nötig. Du kannst `headers:` bzw. `X-API-Key` in den folgenden Beispielen einfach weglassen.

### Variante B: Protected Mode (`PLANTSTACK_API_SECRET` gesetzt)
PlantStack trennt **reinen Lesezugriff für Status-Widgets** von **Schreib- und Vollzugriff**:

1. **Read-Only Status-Token (`PLANTSTACK_STATUS_TOKEN`)** – *Empfohlen für Status-Sensoren*
   - Strikt beschränkt auf `GET /api/plants/status`.
   - Akzeptiert per Header `X-API-Key: <token>`, `Authorization: Bearer <token>` oder Query-Parameter `?token=<token>`.
   - Kann **keine** Pflanzen gießen und **nicht** `/api/plants` abrufen.
2. **Master-API-Secret (`PLANTSTACK_API_SECRET`)** – *Nötig für Gieß-Befehle & vollständige Pflanzenliste*
   - Erforderlich für `POST /api/plants/<id>/action`, `POST /api/plants/batch-action`, `GET /api/plants` und `GET /api/plants/<id>`.
   - Muss als HTTP-Header gesendet werden (`X-API-Key: <secret>` oder `Authorization: Bearer <secret>`). Das Anhängen als `?token=` in der URL wird für das Master-Secret **nicht** akzeptiert.

Lege deine Zugangsdaten am besten sauber in Home Assistants `secrets.yaml` ab:
```yaml
# /config/secrets.yaml
plantstack_status_token: "dein_readonly_status_token"
plantstack_api_secret: "dein_plantstack_api_secret"
```

---

## 3. Pflanzen-IDs (UUIDs) herausfinden

Um in Home Assistant gezielt eine bestimmte Pflanze anzusprechen, benötigst du ihre UUID (`id`). Du findest sie direkt in der PlantStack-Oberfläche oder per API:

- **Option 1 – Auf der Pflanzen-Detailkarte:** Öffne auf dem Dashboard eine beliebige Pflanze und klicke unten links im Footer auf den Chip `ID: ...`, um die UUID mit einem Klick zu kopieren.
- **Option 2 – Gesamtliste & Export in den Einstellungen:** Öffne **Einstellungen → Smart Home & Pflanzen-IDs**, um alle aktiven Pflanzen-IDs auf einen Blick zu sehen, einzeln zu kopieren oder als **CSV** bzw. **JSON** herunterzuladen.
- **Option 3 – Per `curl` / Terminal:**

```bash
# Im Protected Mode:
curl -H "X-API-Key: DEIN_PLANTSTACK_API_SECRET" http://<PLANTSTACK-IP>:9666/api/plants

# Im Open LAN Mode:
curl http://<PLANTSTACK-IP>:9666/api/plants
```

Wenn eine Pflanze aktuell überfällig ist, steht ihre `id` zusätzlich auch in der kompakteren Antwort von `GET /api/plants/status`.

---

## 4. Daten auslesen: PlantStack → Home Assistant

### 4.1 Zähler & Liste fälliger Pflanzen

Füge folgenden Block in deine `configuration.yaml` von Home Assistant ein (`<PLANTSTACK-IP>` anpassen):

```yaml
rest:
  - resource: "http://<PLANTSTACK-IP>:9666/api/plants/status"
    scan_interval: 300 # Alle 5 Minuten abfragen
    headers:
      # Im Open LAN Mode diese Header-Zeilen einfach weglassen
      X-API-Key: !secret plantstack_status_token
    sensor:
      - name: "PlantStack Fällige Pflanzen"
        unique_id: plantstack_overdue_plants
        value_template: "{{ value_json.count | int(0) }}"
        unit_of_measurement: "Pflanzen"
        icon: mdi:watering-can
        json_attributes:
          - overdue
          - status
```

**Was `/api/plants/status` zurückgibt:**
- `count`: Anzahl aller aktiven (nicht archivierten) Pflanzen, bei denen heute oder überfällig mindestens eine Aufgabe ansteht (Gießen, Düngen, Schädlings- oder Pilzschutz).
- `overdue`: Liste mit `{ id, name, location, waterDueDays }`.
  - `waterDueDays <= 0`: Gießen ist heute fällig (`0`) oder überfällig (`-1`, `-2`, …).
  - *Hinweis:* Ist bei einer Pflanze z. B. nur das Düngen fällig, erscheint sie ebenfalls in `overdue`, auch wenn `waterDueDays > 0` ist.
- Alle Intervalle berücksichtigen bereits automatisch die **saisonale Winterruhe** und die **Wetter-Anpassung (Open-Meteo)**.

### 4.2 Einzelne Pflanze oder Frostwarnungen überwachen

Über `GET /api/plants` (alle Pflanzen) oder `GET /api/plants/<UUID>` (eine Pflanze) kannst du weitere Details wie `frostWarning`, `wateredCount` oder `lastWatered` in Home Assistant holen (im Protected Mode ist hierfür `plantstack_api_secret` erforderlich):

```yaml
rest:
  - resource: "http://<PLANTSTACK-IP>:9666/api/plants"
    scan_interval: 1800 # Alle 30 Minuten abfragen
    headers:
      X-API-Key: !secret plantstack_api_secret
    sensor:
      - name: "PlantStack Frostwarnung Pflanzen"
        unique_id: plantstack_frost_warning_plants
        value_template: "{{ (value_json | selectattr('frostWarning', 'equalto', true) | list) | length }}"
        unit_of_measurement: "Pflanzen"
        icon: mdi:snowflake-alert

  - resource: "http://<PLANTSTACK-IP>:9666/api/plants/DEINE-PFLANZEN-UUID"
    scan_interval: 600
    headers:
      X-API-Key: !secret plantstack_api_secret
    sensor:
      - name: "Monstera Gießzähler"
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

### 4.3 Dashboard-Karte: Tägliche Gießliste

Lege auf deinem Home-Assistant-Dashboard eine **Markdown-Karte** an:

```yaml
type: markdown
title: 🌱 Gießplan (PlantStack)
content: >
  {% set count = states('sensor.plantstack_overdue_plants') | int(0) %}
  {% if count == 0 %}
    Alle Pflanzen sind bestens versorgt. 🌿
  {% else %}
    **{{ count }} Pflanze(n) brauchen Pflege:**
    {% for p in state_attr('sensor.plantstack_overdue_plants', 'overdue') or [] %}
    - **{{ p.name }}** ({{ p.location }}) – {% if p.waterDueDays < 0 %}{{ p.waterDueDays | abs }} Tage überfällig{% elif p.waterDueDays == 0 %}heute fällig{% else %}Dünger/Pflege fällig{% endif %}
    {% endfor %}
  {% endif %}
```

---

## 5. Aktionen auslösen: Home Assistant → PlantStack

### 5.1 `rest_command` Befehle einrichten

Ergänze deine Home Assistant `configuration.yaml` um diese beiden Befehle und lade **RESTful Command** neu (bzw. starte Home Assistant neu):

```yaml
rest_command:
  plantstack_care_action:
    url: "http://<PLANTSTACK-IP>:9666/api/plants/{{ plant_id }}/action"
    method: POST
    headers:
      Content-Type: "application/json"
      # Wichtig: Hier muss PLANTSTACK_API_SECRET stehen (nicht PLANTSTACK_STATUS_TOKEN).
      # Im Open LAN Mode diese Zeile weglassen.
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

**Unterstützte Werte für `action` bei `/api/plants/<id>/action`:**
- `"water"` – Gießen erfassen (`lastWatered = jetzt`, erhöht `wateredCount`, schreibt `WATER`-Event)
- `"fertilize"` – Düngen erfassen (`lastFertilized = jetzt`, schreibt `FERTILIZE`-Event)
- `"bug"` – Schädlingsbekämpfung erfassen (`lastBug = jetzt`, schreibt `BUG`-Event)
- `"fungus"` – Pilzschutz erfassen (`lastFungus = jetzt`, schreibt `FUNGUS`-Event)
- `"prune"` – Rückschnitt erfassen (`lastPruned = jetzt`, schreibt `PRUNE`-Event)
- `"repot"` – Umtopfen erfassen (`lastRepotted = jetzt`, schreibt `REPOT`-Event)
- `"snooze"` – Gießen um **+2 Tage** verschieben, ohne die Pflege-Historie zu verfälschen

### 5.2 Dashboard-Buttons (Gießen, Schlummern, Düngen)

Mit einer **Horizontaler Stapel**- oder **Button**-Karte kannst du direkt aus dem Dashboard heraus pflegen:

```yaml
type: horizontal-stack
cards:
  - type: button
    name: Monstera gießen
    icon: mdi:watering-can-outline
    tap_action:
      action: perform-action
      perform_action: rest_command.plantstack_care_action
      data:
        plant_id: "DEINE-PFLANZEN-UUID"
        action: "water"

  - type: button
    name: Schlummern (+2T)
    icon: mdi:clock-plus-outline
    tap_action:
      action: perform-action
      perform_action: rest_command.plantstack_care_action
      data:
        plant_id: "DEINE-PFLANZEN-UUID"
        action: "snooze"

  - type: button
    name: Düngen
    icon: mdi:bottle-tonic-plus-outline
    tap_action:
      action: perform-action
      perform_action: rest_command.plantstack_care_action
      data:
        plant_id: "DEINE-PFLANZEN-UUID"
        action: "fertilize"
```

---

## 6. Praxis-Beispiele & Automationen

### 6.1 Morgendliche Push-Benachrichtigung bei fälligen Pflanzen

Schickt dir jeden Morgen um `09:00` Uhr eine Übersicht aufs Handy, sobald mindestens eine Pflanze Pflege braucht:

```yaml
alias: "PlantStack: Morgendliche Erinnerung"
trigger:
  - trigger: time
    at: "09:00:00"
condition:
  - condition: numeric_state
    entity_id: sensor.plantstack_overdue_plants
    above: 0
action:
  - action: notify.mobile_app_dein_handy
    data:
      title: "🌱 {{ states('sensor.plantstack_overdue_plants') }} Pflanzen brauchen Pflege"
      message: >
        {% for p in state_attr('sensor.plantstack_overdue_plants', 'overdue') or [] %}
        • {{ p.name }} ({{ p.location }}){% if not loop.last %}, {% endif %}
        {% endfor %}
```

### 6.2 Physischer Zigbee-Taster oder NFC-Tag an der Gießkanne

Klebe einen NFC-Tag an die Gießkanne oder lege einen Zigbee-Schalter ans Pflanzenregal – ein Klick markiert **alle aktuell fälligen Pflanzen** auf einmal als gegossen:

```yaml
alias: "PlantStack: Zigbee-Taster gießt alle fälligen Pflanzen"
trigger:
  - trigger: event
    event_type: zha_event # Alternativ mqtt oder tag_scanned bei NFC-Tags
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

> **Hinweis:** Durch `homeassistant.update_entity` aktualisiert Home Assistant den PlantStack-Sensor sofort nach dem Gießen und wartet nicht erst das nächste 5-Minuten-Intervall ab.

### 6.3 Smarter Workaround: Auto-Gießerkennung per Zigbee-Bodenfeuchtigkeitssensor

Wenn in deinem Topf ein Zigbee-Bodenfeuchtigkeitssensor steckt, erkennt Home Assistant den plötzlichen Feuchtigkeitsanstieg beim Gießen und hakt die Pflanze automatisch in PlantStack ab:

```yaml
alias: "Monstera: Gießen automatisch über Bodenfeuchte erkennen"
trigger:
  - trigger: numeric_state
    entity_id: sensor.monstera_bodenfeuchtigkeit
    above: 55 # Schwellenwert je nach Substrat und Sensor anpassen
condition:
  # Sperrzeit: Nicht öfter als alle 12 Stunden (43200s) auslösen
  - condition: template
    value_template: >
      {% set last = state_attr(this.entity_id, 'last_triggered') %}
      {{ last is none or (now() - last).total_seconds() > 43200 }}
action:
  - action: rest_command.plantstack_care_action
    data:
      plant_id: "DEINE-PFLANZEN-UUID"
      action: "water"
  - action: homeassistant.update_entity
    target:
      entity_id: sensor.plantstack_overdue_plants
```

Zusätzlich kannst du in Home Assistant eine zweite Automation anlegen, die dir bei `below: 25` eine Warnung aufs Handy schickt – so übernimmt Home Assistant die Live-Sensorik und PlantStack bleibt deine zentrale Pflege-Historie.

### 6.4 Frostwarnung für Balkon- & Außenpflanzen

Voraussetzung sind gesetzte Koordinaten in den PlantStack-Einstellungen sowie der Sensor `PlantStack Frostwarnung Pflanzen` aus [Abschnitt 4.2](#42-einzelne-pflanze-oder-frostwarnungen-überwachen):

```yaml
alias: "PlantStack: Frostwarnung für Außenpflanzen"
trigger:
  - trigger: numeric_state
    entity_id: sensor.plantstack_frost_warning_plants
    above: 0
action:
  - action: notify.mobile_app_dein_handy
    data:
      title: "❄️ Frostwarnung für deine Pflanzen"
      message: "Schau in PlantStack – für {{ states('sensor.plantstack_frost_warning_plants') }} Außen-/Balkonpflanze(n) liegt eine Frostwarnung (< 2 °C) vor."
```

---

## 7. Fehlerbehebung & FAQ

- **`401 Unauthorized` bei `POST /api/plants/<id>/action` oder `GET /api/plants`:**
  Prüfe, ob du wirklich `PLANTSTACK_API_SECRET` (und **nicht** `PLANTSTACK_STATUS_TOKEN`) verwendest und ihn als Header `X-API-Key` oder `Authorization: Bearer` sendest – nicht als `?token=` in der URL.
- **`429 Too Many Requests` (`Retry-After: 60`):**
  Nach zu vielen fehlgeschlagenen Auth-Versuchen (20 pro Minute) blockiert PlantStack kurzzeitig. Korrigiere das Secret in der `secrets.yaml`, warte 60 Sekunden und lade Home Assistant neu.
- **`403 CSRF check failed`:**
  Tritt bei `rest_command` nicht auf, solange ein gültiger `X-API-Key` / `Authorization: Bearer`-Header genutzt wird oder kein Browser-`Origin`/`Referer` mitgesendet wird. Wenn du PlantStack über eine andere Domain einbettest, trage diese in `PLANTSTACK_PUBLIC_ORIGIN` in der `.env` von PlantStack ein.
- **Verbindung abgelehnt (`Connection refused`) aus Home Assistant:**
  Nutze niemals `localhost` oder `127.0.0.1`, wenn Home Assistant und PlantStack in getrennten Docker-Containern laufen. Verwende die LAN-IP des Hosts (z. B. `192.168.1.50:9666`) oder den gemeinsamen Docker-Servicenamen.
- **Sensor steht nach dem Anlegen auf `unknown`:**
  Nach dem ersten Hinzufügen von `rest:` oder `rest_command:` in der `configuration.yaml` muss Home Assistant einmal komplett neu gestartet werden.
