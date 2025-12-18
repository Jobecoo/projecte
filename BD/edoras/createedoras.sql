-- ============================================
-- Base de Dades: Edoras
-- Descripció: Sistema de gestió de cavalls, propietaris, veterinaris i medicaments
-- ============================================

-- Eliminació de taules si existeixen (per poder recrear-les)
DROP TABLE IF EXISTS MEDICAMENTS;
DROP TABLE IF EXISTS VETERINARIS;
DROP TABLE IF EXISTS PROPIETARIS;
DROP TABLE IF EXISTS CAVALLS;
DROP TABLE IF EXISTS CLIENTS;

-- ============================================
-- Taula: CLIENTS
-- ============================================
CREATE TABLE CLIENTS (
    codi INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    cognom VARCHAR(50) NOT NULL
);

-- ============================================
-- Taula: CAVALLS
-- ============================================
CREATE TABLE CAVALLS (
    codi INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    raça VARCHAR(50) NOT NULL,
    edat INT NOT NULL CHECK (edat >= 0),
    color VARCHAR(30) NOT NULL,
    estat ENUM('apte', 'entrenament', 'recuperacio') NOT NULL DEFAULT 'apte'
);

-- ============================================
-- Taula: PROPIETARIS
-- ============================================
CREATE TABLE PROPIETARIS (
    codi INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    cognom VARCHAR(50) NOT NULL,
    llinatge ENUM('noble', 'guerrer') NOT NULL,
    rang_militar VARCHAR(50),
    ciutat VARCHAR(50) NOT NULL,
    zona VARCHAR(50) NOT NULL
);

-- ============================================
-- Taula: VETERINARIS
-- ============================================
CREATE TABLE VETERINARIS (
    codi INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(50) NOT NULL,
    cognom VARCHAR(50) NOT NULL,
    familia VARCHAR(50),
    especialitat ENUM('lesions_batalla', 'malalties', 'nutricio', 'remeis_especials', 'magia_curativa') NOT NULL
);

-- ============================================
-- Taula: MEDICAMENTS
-- ============================================
CREATE TABLE MEDICAMENTS (
    codi INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    descripcio TEXT,
    tipus ENUM('ungüent', 'beuratge', 'magica', 'herba_medicinal') NOT NULL,
    dosi_recomanada VARCHAR(100) NOT NULL,
    efectes_secundaris TEXT
);

-- ============================================
-- Comentaris sobre les taules
-- ============================================

-- CLIENTS: Taula bàsica de clients del sistema
-- CAVALLS: Gestió de cavalls amb control d'estat (apte, entrenament, recuperacio)
-- PROPIETARIS: Propietaris amb llinatge (noble o guerrer) i informació militar
-- VETERINARIS: Professionals amb especialitats específiques per a cavalls
-- MEDICAMENTS: Catàleg de medicaments amb tipus i informació de dosificació
