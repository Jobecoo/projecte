# Guia Pràctica: VPN + Active Directory amb Carpetes Personals

## 📋 Objectiu de la Pràctica

Configurar un entorn amb dues màquines virtuals (servidor i client) on:
- El **servidor** permeti als usuaris accedir a les seves carpetes personals
- Els usuaris puguin connectar-se remotament al servidor mitjançant **VPN**
- Tot utilitzant **VirtualBox** amb xarxes internes

---

## 🌐 Esquema de Xarxes

![Esquema de la Xarxa](/home/alumnat/Escriptori/LOL/VPN + AD/esquema_xarxa.png)

### Servidor AD (Windows Server)
- **Adaptador 1 (Xarxa Interna)**: `intnet1` → IP: `192.168.2.101/24` (Xarxa Interna - Carpetes Personals)
- **Adaptador 2 (Xarxa Interna)**: `intnet2` → IP: `10.10.1.1/24` (Xarxa Externa - Connexió VPN)

### Client W (Windows 10/11)
- **Adaptador 1 (Xarxa Interna)**: `intnet2` → IP: `10.10.1.2/24` (Xarxa Externa)

### Pool d'Adreces VPN
- **Rang VPN**: `172.16.0.10 - 172.16.0.50` (Adreces assignades als clients VPN)

> [!IMPORTANT]
> - Totes les xarxes són **Xarxa Interna** a VirtualBox
> - La **192.168.2.x** és la xarxa interna del servidor (per carpetes personals)
> - La **10.10.1.x** és la xarxa externa que simula Internet
> - La **172.16.0.x** és el rang d'IPs que s'assignaran als clients quan es connectin per VPN

---

## 🛠️ Requisits Previs

- **VirtualBox** instal·lat
- **ISO de Windows Server** (2016/2019/2022)
- **ISO de Windows 10/11** (Client)
- Mínim **4GB RAM** per al servidor
- Mínim **2GB RAM** per al client

---

## 📦 FASE 1: Preparació de les Màquines Virtuals

### 1.1. Crear la Màquina Virtual del Servidor

1. Obre **VirtualBox** i clica **"Nueva"**
2. Configura els paràmetres:
   - **Nom**: `Servidor-AD-VPN`
   - **Tipus**: Microsoft Windows
   - **Versió**: Windows Server 2019 (64-bit)
   - **RAM**: 4096 MB (4GB)
   - **Disc dur**: 50 GB (VDI, reservat dinàmicament)

3. **Configurar Xarxes del Servidor**:
   - Selecciona la màquina → **Configuración** → **Red**
   
   **Adaptador 1**:
   - ✅ Habilitar adaptador de red
   - Conectado a: **Red interna**
   - Nombre: `intnet1`
   
   **Adaptador 2**:
   - ✅ Habilitar adaptador de red
   - Conectado a: **Red interna**
   - Nombre: `intnet2`

4. Inserta la ISO de Windows Server i inicia la màquina
5. Instal·la Windows Server (instal·lació completa amb GUI)

### 1.2. Crear la Màquina Virtual del Client

1. A VirtualBox, clica **"Nueva"**
2. Configura els paràmetres:
   - **Nom**: `Client-Windows`
   - **Tipus**: Microsoft Windows
   - **Versió**: Windows 10/11 (64-bit)
   - **RAM**: 2048 MB (2GB)
   - **Disc dur**: 40 GB (VDI, reservat dinàmicament)

3. **Configurar Xarxa del Client**:
   - Selecciona la màquina → **Configuración** → **Red**
   
   **Adaptador 1**:
   - ✅ Habilitar adaptador de red
   - Conectado a: **Red interna**
   - Nombre: `intnet2`

4. Inserta la ISO de Windows 10/11 i inicia la màquina
5. Instal·la Windows 10/11

---

## 🖥️ FASE 2: Configuració del Servidor

### 2.1. Configurar les Adreces IP del Servidor

1. Inicia el **Servidor-AD-VPN**
2. Obre **Panel de control** → **Centro de redes y recursos compartidos** → **Cambiar configuración del adaptador**

3. **Configurar Adaptador 1 (Xarxa Interna - 192.168.2.101)**:
   - Botó dret sobre l'adaptador → **Propiedades**
   - Selecciona **Protocolo de Internet versión 4 (TCP/IPv4)** → **Propiedades**
   - Marca **Usar la siguiente dirección IP**:
     ```
     Dirección IP: 192.168.2.101
     Máscara de subred: 255.255.255.0
     Puerta de enlace: (deixar en blanc)
     DNS preferido: 127.0.0.1
     ```
   - Clica **Aceptar**

4. **Configurar Adaptador 2 (Xarxa Externa - 10.10.1.1)**:
   - Botó dret sobre l'adaptador → **Propiedades**
   - Selecciona **Protocolo de Internet versión 4 (TCP/IPv4)** → **Propiedades**
   - Marca **Usar la siguiente dirección IP**:
     ```
     Dirección IP: 10.10.1.1
     Máscara de subred: 255.255.255.0
     Puerta de enlace: (deixar en blanc)
     DNS preferido: 127.0.0.1
     ```
   - Clica **Aceptar**

5. Renombra els adaptadors per identificar-los millor:
   - Adaptador amb IP `192.168.2.101` → **"Red_Interna"**
   - Adaptador amb IP `10.10.1.1` → **"Red_Externa"**

### 2.2. Instal·lar Active Directory Domain Services (AD DS)

1. Obre **Administrador del servidor**
2. Clica **Administrar** → **Agregar roles y características**
3. Clica **Siguiente** fins arribar a **Roles de servidor**
4. Marca ✅ **Active Directory Domain Services**
5. Clica **Agregar características** quan aparegui el popup
6. Continua clicant **Siguiente** fins a **Instalar**
7. Espera que finalitzi la instal·lació

...............................

### 2.3. Promoure el Servidor a Controlador de Domini

1. Al **Administrador del servidor**, clica la bandera groga amb el triangle ⚠️
2. Clica **Promover este servidor a controlador de dominio**
3. Selecciona **Agregar un nuevo bosque**
4. Introdueix el nom del domini: `empresa.local`
5. Clica **Siguiente**
6. Configura la contrasenya de DSRM (mode restauració): `P@ssw0rd123`
7. Continua clicant **Siguiente** (deixa les opcions per defecte)
8. Clica **Instalar**
9. El servidor es reiniciarà automàticament

> [!NOTE]
> Després del reinici, hauràs d'iniciar sessió amb `EMPRESA\Administrator`

### 2.4. Crear Usuaris i Carpetes Personals

#### Crear Usuaris

1. Obre **Herramientas** → **Usuarios y equipos de Active Directory**
2. Expandeix `empresa.local` → Botó dret sobre **Users** → **Nuevo** → **Usuario**
3. Crea els següents usuaris:

   **Usuari 1**:
   ```
   Nombre: Joan
   Apellidos: Garcia
   Nombre de inicio de sesión: jgarcia
   Contraseña: P@ssw0rd123
   ☐ El usuario debe cambiar la contraseña...
   ✅ La contraseña nunca expira
   ```

   **Usuari 2**:
   ```
   Nombre: Maria
   Apellidos: Lopez
   Nombre de inicio de sesión: mlopez
   Contraseña: P@ssw0rd123
   ☐ El usuario debe cambiar la contraseña...
   ✅ La contraseña nunca expira
   ```

#### Crear Carpetes Personals

1. Obre **Explorador de archivos**
2. Crea una carpeta a `C:\CarpetesPersonals`
3. Dins de `C:\CarpetesPersonals`, crea:
   - `jgarcia`
   - `mlopez`

4. **Compartir la carpeta principal**:
   - Botó dret sobre `C:\CarpetesPersonals` → **Propiedades**
   - Pestanya **Compartir** → **Uso compartido avanzado**
   - ✅ Marca **Compartir esta carpeta**
   - Nom del recurs compartit: `CarpetesPersonals$` (el `$` la fa oculta)
   - Clica **Permisos** → Afegeix **Usuarios del dominio** amb **Control total**
   - Clica **Aceptar**

5. **Configurar permisos NTFS**:
   - Pestanya **Seguridad** → **Editar**
   - Afegeix **Usuarios del dominio** amb **Control total**
   - Clica **Aceptar**

6. **Assignar carpetes personals als usuaris**:
   - Obre **Usuarios y equipos de Active Directory**
   - Botó dret sobre **jgarcia** → **Propiedades**
   - Pestanya **Perfil**
   - A **Carpeta principal**, marca **Conectar** i configura:
     ```
     Unidad: Z:
     A: \\SERVIDOR-AD-VPN\CarpetesPersonals$\jgarcia
     ```
   - Clica **Aceptar**
   - Repeteix per a **mlopez**

### 2.5. Instal·lar i Configurar el Rol de VPN (RRAS)

#### Instal·lar el Rol

1. Obre **Administrador del servidor**
2. Clica **Administrar** → **Agregar roles y características**
3. Clica **Siguiente** fins a **Roles de servidor**
4. Marca ✅ **Acceso remoto**
5. Clica **Siguiente** fins a **Servicios de rol**
6. Marca ✅ **DirectAccess y VPN (RAS)**
7. Marca ✅ **Enrutamiento**
8. Clica **Agregar características** si apareix
9. Continua fins a **Instalar**

#### Configurar RRAS per a VPN

1. Obre **Herramientas** → **Enrutamiento y acceso remoto**
2. Botó dret sobre el servidor → **Configurar y habilitar Enrutamiento y acceso remoto**
3. Selecciona **Configuración personalizada** → **Siguiente**
4. Marca ✅ **Acceso VPN**
5. Marca ✅ **Enrutamiento LAN**
6. Clica **Siguiente** → **Finalizar**
7. Clica **Iniciar servicio** quan aparegui el missatge

#### Configurar el Pool d'Adreces IP per VPN

1. A **Enrutamiento y acceso remoto**, expandeix el servidor
2. Botó dret sobre **IPv4** → **Propiedades**
3. Marca ✅ **Grupo de direcciones IP estáticas**
4. Clica **Agregar**
5. Configura el rang:
   ```
   Dirección IP inicial: 172.16.0.10
   Dirección IP final: 172.16.0.50
   Número de direcciones: 41
   ```
6. Clica **Aceptar** → **Aceptar**

> [!NOTE]
> Aquest rang **172.16.0.x** és diferent de les xarxes internes. Quan un client es connecti per VPN, rebrà una IP d'aquest rang i podrà accedir a la xarxa interna **192.168.2.x** on estan les carpetes personals.

#### Permetre als Usuaris Connectar-se per VPN

1. Obre **Usuarios y equipos de Active Directory**
2. Botó dret sobre **jgarcia** → **Propiedades**
3. Pestanya **Marcado**
4. A **Permiso de acceso a la red**, selecciona **Permitir acceso**
5. Clica **Aceptar**
6. Repeteix per a **mlopez**

### 2.6. Configurar NAT/Enrutament

1. Obre **Enrutamiento y acceso remoto**
2. Expandeix el servidor → **IPv4**
3. Botó dret sobre **NAT** → **Nueva interfaz**
4. Selecciona l'adaptador **Red_Externa** (10.10.1.1)
5. Marca ✅ **Interfaz pública conectada a Internet**
6. Marca ✅ **Habilitar NAT en esta interfaz**
7. Clica **Aceptar**

---

## 💻 FASE 3: Configuració del Client

### 3.1. Configurar la IP del Client

1. Inicia el **Client-Windows**
2. Obre **Configuración** → **Red e Internet** → **Ethernet** → **Cambiar opciones del adaptador**
3. Botó dret sobre l'adaptador → **Propiedades**
4. Selecciona **Protocolo de Internet versión 4 (TCP/IPv4)** → **Propiedades**
5. Configura:
   ```
   Dirección IP: 10.10.1.2
   Máscara de subred: 255.255.255.0
   Puerta de enlace: 10.10.1.1
   DNS preferido: 10.10.1.1
   ```
6. Clica **Aceptar**

### 3.2. Verificar Connectivitat

1. Obre **CMD** o **PowerShell**
2. Executa:
   ```cmd
   ping 10.10.1.1
   ```
3. Hauries de rebre respostes correctes

### 3.3. Configurar la Connexió VPN

1. Obre **Configuración** → **Red e Internet** → **VPN**
2. Clica **Agregar VPN**
3. Configura:
   ```
   Proveedor de VPN: Windows (integrado)
   Nombre de la conexión: VPN Empresa
   Nombre o dirección del servidor: 10.10.1.1
   Tipo de VPN: Protocolo de túnel punto a punto (PPTP)
   Tipo de información de inicio de sesión: Nombre de usuario y contraseña
   ```
4. Clica **Guardar**

> [!NOTE]
> L'adreça del servidor VPN és **10.10.1.1** (la IP de l'adaptador extern del servidor)

### 3.4. Connectar-se a la VPN

1. A **Configuración** → **Red e Internet** → **VPN**
2. Selecciona **VPN Empresa** → **Conectar**
3. Introdueix les credencials:
   ```
   Nombre de usuario: jgarcia
   Contraseña: P@ssw0rd123
   ```
4. Clica **Aceptar**

> [!TIP]
> Si la connexió és exitosa, veuràs "Conectado" sota la VPN

### 3.5. Accedir a la Carpeta Personal

1. Obre **Explorador de archivos**
2. A la barra d'adreces, escriu:
   ```
   \\192.168.2.101\CarpetesPersonals$\jgarcia
   ```
   O també pots utilitzar:
   ```
   \\SERVIDOR-AD-VPN\CarpetesPersonals$\jgarcia
   ```
3. Si et demana credencials, introdueix:
   ```
   Usuario: EMPRESA\jgarcia
   Contraseña: P@ssw0rd123
   ```
4. Hauries de veure la carpeta personal de l'usuari

#### Mapejar la Carpeta com a Unitat de Xarxa

1. Botó dret sobre **Este equipo** → **Conectar a unidad de red**
2. Configura:
   ```
   Unidad: Z:
   Carpeta: \\192.168.2.101\CarpetesPersonals$\jgarcia
   ✅ Conectar de nuevo al iniciar sesión
   ✅ Conectar con otras credenciales
   ```
3. Introdueix les credencials i clica **Aceptar**

> [!IMPORTANT]
> Nota que utilitzem la IP de la xarxa interna **192.168.2.101** per accedir a les carpetes. Això només funcionarà quan estiguis connectat per VPN, ja que la VPN et dona accés a la xarxa interna.

---

## ✅ FASE 4: Verificació i Proves

### 4.1. Proves al Servidor

- [ ] Verifica que els dos adaptadors tenen les IPs correctes
- [ ] Comprova que AD DS està funcionant
- [ ] Verifica que els usuaris estan creats
- [ ] Comprova que les carpetes personals estan compartides
- [ ] Verifica que RRAS està en execució

### 4.2. Proves al Client

- [ ] Fes ping a `10.10.1.1` (hauria de funcionar)
- [ ] Connecta't a la VPN amb l'usuari `jgarcia`
- [ ] Verifica que reps una IP del rang `172.16.0.10-50` (executa `ipconfig` per veure-ho)
- [ ] Fes ping a `192.168.2.101` (hauria de funcionar amb VPN activa)
- [ ] Accedeix a `\\192.168.2.101\CarpetesPersonals$\jgarcia`
- [ ] Crea un fitxer a la carpeta personal i verifica que es guarda

### 4.3. Proves amb el Segon Usuari

1. Desconnecta la VPN
2. Connecta't amb l'usuari `mlopez`
3. Verifica l'accés a la seva carpeta personal
4. Comprova que NO pot accedir a la carpeta de `jgarcia`

---

## 🔧 Resolució de Problemes

### La VPN no es connecta

- Verifica que el servei RRAS està iniciat al servidor
- Comprova que l'usuari té permís d'accés remot
- Revisa el firewall de Windows Server (pot estar bloquejant PPTP)

### No puc accedir a les carpetes personals

- Verifica que la carpeta està compartida
- Comprova els permisos NTFS i de compartició
- Assegura't que estàs connectat a la VPN
- Verifica que utilitzes les credencials correctes amb el domini: `EMPRESA\usuari`

### No tinc connectivitat entre màquines

- Verifica que les xarxes internes estan configurades correctament a VirtualBox
- Comprova que les IPs són correctes
- Revisa que el DNS apunta al servidor (10.10.1.1 per al client)
- Desactiva temporalment el firewall per descartar que sigui el problema

### El client no rep IP de la VPN

- Verifica el pool d'adreces IP a RRAS
- Comprova que hi ha adreces disponibles al rang
- Reinicia el servei RRAS

---

## 📊 Diagrama de la Xarxa

```
┌──────────────────────────────────────────────────────────────────┐
│                         VIRTUALBOX                                │
│                                                                   │
│  ┌──────────────────────────────┐                                │
│  │   SERVIDOR-AD-VPN            │                                │
│  │                              │                                │
│  │  ┌────────────────────────┐  │                                │
│  │  │ Adaptador 1            │  │                                │
│  │  │ Red Interna: intnet1   │──┼───┐                            │
│  │  │ IP: 192.168.2.101      │  │   │ Xarxa Interna              │
│  │  └────────────────────────┘  │   │ (192.168.2.0/24)           │
│  │                              │   │ Carpetes Personals         │
│  │  ┌────────────────────────┐  │   │                            │
│  │  │ Adaptador 2            │  │   │                            │
│  │  │ Red Interna: intnet2   │──┼───┼───┐                        │
│  │  │ IP: 10.10.1.1          │  │   │   │ Xarxa Externa          │
│  │  └────────────────────────┘  │   │   │ (10.10.1.0/24)         │
│  │                              │   │   │ Connexió VPN           │
│  │  Serveis:                    │   │   │                        │
│  │  - Active Directory          │   │   │                        │
│  │  - DNS                       │   │   │                        │
│  │  - VPN (RRAS)                │   │   │                        │
│  │  - Carpetes Compartides      │   │   │                        │
│  │  - Pool VPN: 172.16.0.10-50  │   │   │                        │
│  └──────────────────────────────┘   │   │                        │
│                                     │   │                        │
│  ┌──────────────────────────────┐   │   │                        │
│  │   CLIENT-WINDOWS             │   │   │                        │
│  │                              │   │   │                        │
│  │  ┌────────────────────────┐  │   │   │                        │
│  │  │ Adaptador 1            │  │   │   │                        │
│  │  │ Red Interna: intnet2   │──┼───┼───┘                        │
│  │  │ IP: 10.10.1.2          │  │   │                            │
│  │  └────────────────────────┘  │   │                            │
│  │                              │   │                            │
│  │  Connexió VPN (PPTP)         │   │                            │
│  │  ├─ IP VPN: 172.16.0.x      │───┘ (Túnel VPN)                │
│  │  └─ Accés: 192.168.2.101    │     Accedeix a xarxa interna   │
│  └──────────────────────────────┘                                │
│                                                                   │
│  FLUX DE CONNEXIÓ:                                               │
│  1. Client (10.10.1.2) → Servidor VPN (10.10.1.1)                │
│  2. Client rep IP VPN (172.16.0.x)                               │
│  3. Client pot accedir a 192.168.2.101 (carpetes personals)     │
└──────────────────────────────────────────────────────────────────┘
```

---

### 📖 Explicació del Funcionament de la VPN

> [!NOTE]
> **Com funcionen les tres xarxes?**
>
> 1. **Xarxa Interna (192.168.2.0/24)**:
>    - Aquesta és la xarxa "privada" del servidor
>    - Aquí estan les carpetes personals i recursos interns
>    - Només accessible des de dins del servidor o via VPN
>
> 2. **Xarxa Externa (10.10.1.0/24)**:
>    - Simula "Internet" o una xarxa pública
>    - El client està connectat aquí directament
>    - El servidor VPN escolta connexions aquí (10.10.1.1)
>
> 3. **Pool VPN (172.16.0.10-50)**:
>    - Quan un client es connecta per VPN, rep una IP d'aquest rang
>    - Aquesta IP és virtual i només existeix dins del túnel VPN
>    - Amb aquesta IP, el client pot accedir a la xarxa interna (192.168.2.x)

> [!IMPORTANT]
> **Flux de connexió pas a pas:**
> 1. El client (10.10.1.2) es connecta al servidor VPN (10.10.1.1)
> 2. El servidor assigna una IP del pool VPN (per exemple, 172.16.0.10)
> 3. Ara el client té **dues IPs**:
>    - IP física: 10.10.1.2 (xarxa externa)
>    - IP VPN: 172.16.0.10 (túnel VPN)
> 4. A través del túnel VPN, el client pot accedir a 192.168.2.101 (xarxa interna)
> 5. Així pot accedir a les carpetes personals que estan a la xarxa interna

---

## 📝 Notes Finals

> [!IMPORTANT]
> - Aquesta configuració és per a un entorn de pràctiques/laboratori
> - En producció, utilitzaries contrasenyes més segures
> - PPTP és un protocol antic; en producció s'utilitza L2TP/IPsec o IKEv2
> - Considera activar el firewall després de verificar que tot funciona

> [!TIP]
> - Fes snapshots a VirtualBox abans de canvis importants
> - Documenta qualsevol canvi que facis
> - Prova amb diferents usuaris per verificar els permisos

---

## ✨ Resum de Credencials

| Recurs | Usuari | Contrasenya |
|--------|--------|-------------|
| Servidor (Administrator) | `EMPRESA\Administrator` | (la que configuris) |
| Usuari 1 | `EMPRESA\jgarcia` | `P@ssw0rd123` |
| Usuari 2 | `EMPRESA\mlopez` | `P@ssw0rd123` |
| DSRM | - | `P@ssw0rd123` |

---

## 📚 Recursos Addicionals

- [Documentació oficial de Windows Server](https://docs.microsoft.com/windows-server/)
- [Configuració de RRAS](https://docs.microsoft.com/windows-server/remote/remote-access/ras/routing-and-remote-access-service-rras)
- [Active Directory Domain Services](https://docs.microsoft.com/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview)

---

**Data de creació**: 16 de desembre de 2025  
**Versió**: 1.0  
**Autor**: Guia pràctica per a l'assignatura de Sistemes Operatius en Xarxa
