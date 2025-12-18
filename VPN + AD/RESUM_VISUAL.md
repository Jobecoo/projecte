# Resum Visual - Configuració VPN + AD

## Esquema de la Pràctica

![Esquema Original de la Pràctica](/home/alumnat/Escriptori/LOL/VPN + AD/esquema_xarxa.png)

---

## Configuració de Xarxes

### 🖥️ Servidor AD
- **Nom**: `SERVIDOR-AD-VPN`
- **Adaptador 1** (intnet1): `192.168.2.101/24` - Xarxa Interna
- **Adaptador 2** (intnet2): `10.10.1.1/24` - Xarxa Externa

### 💻 Client Windows
- **Nom**: `CLIENT-WINDOWS`
- **Adaptador 1** (intnet2): `10.10.1.2/24` - Xarxa Externa

### 🔐 Pool VPN
- **Rang**: `172.16.0.10 - 172.16.0.50`
- **Protocol**: PPTP
- **Connexió**: 10.10.1.1

---

## Taula Resum d'Adreces IP

| Component | Xarxa | IP | Propòsit |
|-----------|-------|-----|----------|
| Servidor - Adaptador 1 | intnet1 | 192.168.2.101 | Xarxa interna (Carpetes personals) |
| Servidor - Adaptador 2 | intnet2 | 10.10.1.1 | Xarxa externa (Connexió VPN) |
| Client | intnet2 | 10.10.1.2 | Xarxa externa |
| Pool VPN | Virtual | 172.16.0.10-50 | IPs assignades als clients VPN |

---

## Com Funciona?

```
┌─────────────────────────────────────────────────────────────┐
│                    ABANS DE LA VPN                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Client (10.10.1.2)  ────────►  Servidor (10.10.1.1)       │
│                                                              │
│  ✅ Pot fer ping al servidor                                │
│  ❌ NO pot accedir a 192.168.2.101 (xarxa interna)          │
│                                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                   DESPRÉS DE LA VPN                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  Client:                                                     │
│  ├─ IP Física: 10.10.1.2                                    │
│  └─ IP VPN: 172.16.0.10  ──┐                                │
│                            │                                 │
│                            ▼                                 │
│                     Túnel VPN (PPTP)                         │
│                            │                                 │
│                            ▼                                 │
│                    Servidor VPN (10.10.1.1)                  │
│                            │                                 │
│                            ▼                                 │
│                  Xarxa Interna (192.168.2.101)              │
│                            │                                 │
│                            ▼                                 │
│                   Carpetes Personals                         │
│                                                              │
│  ✅ Pot fer ping a 10.10.1.1                                │
│  ✅ Pot fer ping a 192.168.2.101                            │
│  ✅ Pot accedir a \\192.168.2.101\CarpetesPersonals$        │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Usuaris Creats

| Usuari | Nom Complet | Contrasenya | Carpeta Personal |
|--------|-------------|-------------|------------------|
| jgarcia | Joan Garcia | P@ssw0rd123 | Z: → \\\\SERVIDOR-AD-VPN\\CarpetesPersonals$\\jgarcia |
| mlopez | Maria Lopez | P@ssw0rd123 | Z: → \\\\SERVIDOR-AD-VPN\\CarpetesPersonals$\\mlopez |

---

## Checklist Ràpida

### Al Servidor
- [ ] Instal·lar Windows Server
- [ ] Configurar IPs: 192.168.2.101 i 10.10.1.1
- [ ] Instal·lar AD DS
- [ ] Promoure a controlador de domini (empresa.local)
- [ ] Crear usuaris (jgarcia, mlopez)
- [ ] Crear i compartir carpetes personals
- [ ] Instal·lar rol RRAS (VPN)
- [ ] Configurar pool VPN: 172.16.0.10-50
- [ ] Permetre accés VPN als usuaris

### Al Client
- [ ] Instal·lar Windows 10/11
- [ ] Configurar IP: 10.10.1.2
- [ ] Fer ping a 10.10.1.1 (ha de funcionar)
- [ ] Crear connexió VPN a 10.10.1.1
- [ ] Connectar-se amb usuari jgarcia
- [ ] Verificar IP VPN (172.16.0.x) amb ipconfig
- [ ] Accedir a \\\\192.168.2.101\\CarpetesPersonals$\\jgarcia
- [ ] Mapejar unitat Z:

---

## Notes Importants

> [!IMPORTANT]
> - **Totes les xarxes són "Xarxa Interna"** a VirtualBox
> - La xarxa **192.168.2.x** només és accessible via VPN
> - El pool **172.16.0.x** és virtual i només existeix dins del túnel VPN
> - Per accedir a les carpetes personals, **has d'estar connectat a la VPN**

> [!TIP]
> - Fes snapshots abans de cada fase important
> - Si la VPN no funciona, comprova el firewall de Windows Server
> - Utilitza `ipconfig /all` per veure totes les IPs (inclosa la VPN)
> - Utilitza `ping 192.168.2.101` per verificar que la VPN funciona

---

**Per més detalls, consulta**: [GUIA_PRACTICA_VPN_AD.md](file:///home/alumnat/Escriptori/LOL/VPN%20+%20AD/GUIA_PRACTICA_VPN_AD.md)
