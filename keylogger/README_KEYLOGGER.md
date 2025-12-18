# Keylogger Educatiu Avançat - Pràctica d'ASIX

## ⚠️ ADVERTÈNCIA LEGAL

Aquest keylogger és **NOMÉS PER A FINS EDUCATIUS** en el context de:
- Cursos de ciberseguretat
- Hacking ètic
- Pràctiques d'ASIX (Administració de Sistemes Informàtics en Xarxa)

**MAI usis aquest codi en:**
- Sistemes que no et pertanyen
- Sense autorització explícita del propietari
- Per a activitats malicioses o il·legals

---

## 🆕 NOVETATS - Versió Avançada

✅ **Enviament automàtic per correu electrònic**  
✅ **Configuració personalitzable amb JSON**  
✅ **Intervals d'enviament configurables**  
✅ **Adjunta fitxers de log als correus**  
✅ **Informes automàtics i finals**

---

## 📋 Requisits

### 1. Instal·lar la llibreria pynput:
```bash
sudo apt install python3-pynput
```

O amb pip (en un entorn virtual):
```bash
pip3 install pynput
```

---

## ⚙️ Configuració del Correu Electrònic

### Pas 1: Executar el programa per primera vegada

Quan executis el keylogger per primera vegada, es crearà automàticament un fitxer `email_config.json` amb la configuració per defecte:

```bash
python3 keylogger.py
```

### Pas 2: Configurar les teves credencials

Edita el fitxer `email_config.json` que s'ha creat:

```json
{
    "email_enabled": true,
    "smtp_server": "smtp.gmail.com",
    "smtp_port": 587,
    "sender_email": "el_teu_email@gmail.com",
    "sender_password": "la_teva_contrasenya_app",
    "receiver_email": "destinatari@gmail.com",
    "send_interval": 300,
    "subject": "Keylogger Report - ASIX Practice"
}
```

### Pas 3: Configurar Gmail (si uses Gmail)

Per usar Gmail, necessites crear una **Contrasenya d'Aplicació**:

1. Ves a la teva compte de Google: https://myaccount.google.com/
2. Seguretat → Verificació en 2 passos (activa-la si no ho està)
3. Contrasenyes d'aplicacions
4. Selecciona "Correu" i "Ordinador"
5. Copia la contrasenya de 16 caràcters generada
6. Enganxa-la al camp `sender_password` del fitxer `email_config.json`

### Paràmetres de Configuració

| Paràmetre | Descripció | Exemple |
|-----------|------------|---------|
| `email_enabled` | Activa/desactiva l'enviament per correu | `true` o `false` |
| `smtp_server` | Servidor SMTP del teu proveïdor | `smtp.gmail.com` |
| `smtp_port` | Port SMTP (normalment 587 per TLS) | `587` |
| `sender_email` | El teu correu electrònic | `teu@gmail.com` |
| `sender_password` | Contrasenya d'aplicació | `abcd efgh ijkl mnop` |
| `receiver_email` | Correu destinatari dels informes | `destinatari@gmail.com` |
| `send_interval` | Interval d'enviament en segons | `300` (5 minuts) |
| `subject` | Assumpte del correu | `Keylogger Report` |

### Altres Proveïdors de Correu

**Outlook/Hotmail:**
```json
"smtp_server": "smtp-mail.outlook.com",
"smtp_port": 587
```

**Yahoo:**
```json
"smtp_server": "smtp.mail.yahoo.com",
"smtp_port": 587
```

---

## 🚀 Ús

### Executar el keylogger:
```bash
python3 keylogger.py
```

### Aturar el keylogger:
- Prem la tecla **ESC**
- O usa **Ctrl+C** a la terminal

---

## 📝 Funcionament

### Característiques Principals

1. **Captura de Tecles**: El programa captura totes les pulsacions de teclat
2. **Emmagatzematge Local**: Les guarda en un fitxer `keylog.txt` al mateix directori
3. **Enviament Automàtic**: Envia informes per correu a intervals regulars
4. **Informe Final**: Quan atures el programa, envia un informe final amb totes les dades
5. **Registre amb Timestamps**: Cada tecla es registra amb data i hora
6. **Tecles Especials**: Detecta Enter, Space, Tab, Backspace, etc.

### Què s'envia per correu?

Cada informe conté:
- **Data i hora** de l'informe
- **Contingut capturat** des de l'últim enviament
- **Fitxer adjunt** amb el log complet (`keylog_YYYYMMDD_HHMMSS.txt`)

---

## 📁 Fitxers Generats

| Fitxer | Descripció |
|--------|------------|
| `keylog.txt` | Registre local de totes les tecles amb timestamps |
| `email_config.json` | Configuració del correu electrònic |

---

## 🎓 Objectius d'Aprenentatge

Amb aquesta pràctica aprendràs:
- Com funcionen els keyloggers
- Ús de la llibreria `pynput` en Python
- Gestió d'esdeveniments de teclat
- Sistema de logging en Python
- Enviament de correus amb SMTP
- Gestió de fils (threading) per tasques en segon pla
- Configuració amb fitxers JSON
- Importància de la seguretat i privacitat

---

## 🛡️ Contramedides

Com a futur administrador de sistemes, també has de saber com detectar keyloggers:

### Detecció
- Monitorar processos sospitosos (`ps aux`, `top`, `htop`)
- Revisar connexions de xarxa (`netstat -tupln`)
- Usar antivirus i antimalware
- Revisar fitxers de log del sistema
- Implementar polítiques de seguretat
- Usar eines de detecció de rootkits (`rkhunter`, `chkrootkit`)

### Prevenció
- Mantenir el sistema actualitzat
- Usar autenticació de dos factors
- Implementar polítiques de contrasenyes fortes
- Educar els usuaris sobre phishing i enginyeria social
- Utilitzar solucions EDR (Endpoint Detection and Response)

---

## 🔍 Exemple de Sortida

```
============================================================
KEYLOGGER EDUCATIU AVANÇAT - PRÀCTICA DE CIBERSEGURETAT
============================================================

⚠️  ADVERTÈNCIA LEGAL ⚠️
Aquest programa és només per a fins educatius.
Usar keyloggers sense autorització és IL·LEGAL.
Només usa'l al teu propi equip o en entorns de laboratori.
============================================================

[*] Configuració guardada a: /home/alumnat/Escriptori/LOL/email_config.json
[*] Keylogger iniciat - Pràctica de Ciberseguretat
[*] Els registres es guardaran a: /home/alumnat/Escriptori/LOL/keylog.txt
[*] Enviament per correu ACTIVAT
[*] Destinatari: destinatari@gmail.com
[*] Interval d'enviament: 300 segons
[*] Prem ESC per aturar el keylogger

[*] Enviant informe automàtic...
[✓] Correu enviat correctament a destinatari@gmail.com

[*] Keylogger aturat per l'usuari
[*] Enviant informe final...
[✓] Correu enviat correctament a destinatari@gmail.com
[*] Registre guardat a: /home/alumnat/Escriptori/LOL/keylog.txt
```

---

## 📚 Recursos Addicionals

- [OWASP - Seguretat en aplicacions](https://owasp.org)
- [Ethical Hacking Guidelines](https://www.eccouncil.org/ethical-hacking/)
- [Python SMTP Documentation](https://docs.python.org/3/library/smtplib.html)
- [Pynput Documentation](https://pynput.readthedocs.io/)

---

## 🐛 Resolució de Problemes

### Error: "Authentication failed"
- Verifica que has creat una contrasenya d'aplicació (no la contrasenya normal)
- Assegura't que la verificació en 2 passos està activada

### Error: "Connection refused"
- Comprova el servidor SMTP i el port
- Verifica la teva connexió a Internet

### No s'envien correus
- Revisa que `email_enabled` està a `true`
- Comprova les credencials al fitxer `email_config.json`

### El programa no captura tecles
- Executa amb `sudo` si és necessari (pot requerir permisos)
- Verifica que `python3-pynput` està instal·lat correctament
