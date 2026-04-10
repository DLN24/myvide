-- ======================================
-- BASE DE DONNÉES : MYVIBE
-- ======================================
CREATE DATABASE myvibe;
USE myvibe;

-- ======================================
-- TABLE UTILISATEURS
-- ======================================
CREATE TABLE utilisateurs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100),
    email VARCHAR(100) UNIQUE
);

-- ======================================
-- TABLE CATEGORIES (musique, sport, etc.)
-- ======================================
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50)
);

-- ======================================
-- TABLE LIEUX (Yaoundé)
-- ======================================
CREATE TABLE lieux (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100),
    adresse VARCHAR(255),
    ville VARCHAR(100),
    categorie_id INT,
    FOREIGN KEY (categorie_id) REFERENCES categories(id)
);

-- ======================================
-- TABLE EVENEMENTS (concerts, matchs, etc.)
-- ======================================
CREATE TABLE evenements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(100),
    date_event DATE,
    lieu_id INT,
    FOREIGN KEY (lieu_id) REFERENCES lieux(id)
);

-- ======================================
-- TABLE MEDIAS (films, livres, musique)
-- ======================================
CREATE TABLE medias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(100),
    type ENUM('film','livre','musique'),
    description TEXT
);

-- ======================================
-- TABLE FAVORIS
-- ======================================
CREATE TABLE favoris (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilisateur_id INT,
    media_id INT,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id),
    FOREIGN KEY (media_id) REFERENCES medias(id)
);

-- ======================================
-- INSERTION DES CATEGORIES
-- ======================================
INSERT INTO categories (nom) VALUES
('musique'),
('cinéma'),
('sport'),
('art'),
('loisir');

-- ======================================
-- INSERTION DES LIEUX (Yaoundé)
-- ======================================
INSERT INTO lieux (nom, adresse, ville, categorie_id) VALUES
('Institut Français du Cameroun', 'Avenue Kennedy', 'Yaoundé', 4),
('Canal Olympia', 'Yaoundé 1', 'Yaoundé', 2),
('Stade Omnisports', 'Mfandena', 'Yaoundé', 3),
('Black & White Club', 'Bastos', 'Yaoundé', 1),
('Parc de la Réunification', 'Centre-ville', 'Yaoundé', 5);

-- ======================================
-- INSERTION DES EVENEMENTS
-- ======================================
INSERT INTO evenements (titre, date_event, lieu_id) VALUES
('Concert live', '2026-06-10', 4),
('Projection film', '2026-06-15', 2),
('Match de football', '2026-06-20', 3);

-- ======================================
-- INSERTION DES MEDIAS
-- ======================================
INSERT INTO medias (titre, type, description) VALUES
('Avengers', 'film', 'Film Marvel'),
('Le Petit Prince', 'livre', 'Livre classique'),
('Afrobeat Hits', 'musique', 'Compilation musique africaine');

-- ======================================
-- INSERTION FAVORIS
-- ======================================
INSERT INTO utilisateurs (nom, email) VALUES
('Dylane', 'dylane@gmail.com');

INSERT INTO favoris (utilisateur_id, media_id) VALUES
(1,1),
(1,3);

-- ======================================
-- REQUETES SQL IMPORTANTES
-- ======================================

-- Voir tous les lieux
SELECT * FROM lieux;

-- Voir les lieux avec leur catégorie
SELECT lieux.nom, categories.nom AS categorie
FROM lieux
JOIN categories ON lieux.categorie_id = categories.id;

-- Voir les événements avec lieu
SELECT evenements.titre, lieux.nom
FROM evenements
JOIN lieux ON evenements.lieu_id = lieux.id;

-- Voir les films uniquement
SELECT * FROM medias WHERE type = 'film';

-- Compter les lieux
SELECT COUNT(*) AS total_lieux FROM lieux;

-- Trier les lieux
SELECT * FROM lieux ORDER BY nom ASC;
