/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19-11.7.2-MariaDB, for Win64 (AMD64)
--
-- Host: 192.168.56.56    Database: TP_ticketing
-- ------------------------------------------------------
-- Server version	12.0.2-MariaDB-ubu2204

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*M!100616 SET @OLD_NOTE_VERBOSITY=@@NOTE_VERBOSITY, NOTE_VERBOSITY=0 */;

--
-- Table structure for table `demande`
--

DROP TABLE IF EXISTS `demande`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8mb4 */;
CREATE TABLE `demande` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `sujet` varchar(255) NOT NULL,
  `nom` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `commune` varchar(100) NOT NULL,
  `departement` varchar(100) NOT NULL,
  `region` varchar(100) NOT NULL,
  `message` text NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `demande`
--

LOCK TABLES `demande` WRITE;
/*!40000 ALTER TABLE `demande` DISABLE KEYS */;
INSERT INTO `demande` VALUES
(1,'Les intempéries ','Gerard Cluzet','gerard@cluzet.fr','Brest','Finistère','Bretagne','La pluie est très présente dans ma ville'),
(2,'Les super pouvoirs','Legolas SonGoku','legolas@songoku.fr','Chambornay-lès-Bellevaux','Haute-Saône','Bourgogne-Franche-Comté','C\'est pas super cool quand meme'),
(3,'dsqfgkujyhdfkuy','Laebvfyrzque','qrhsndj@qreghedytr.com','Olmiccia','Corse-du-Sud','Corse','cacacacacaacaca'),
(4,'Le fleuve qui traverse la ville','Pineau Hugo','hugo@pineau.fr','Moulins','Allier','Auvergne-Rhône-Alpes','L\'Allier, ce fleuve traversant la ville de moulins depuis des milliers d\'années est en fait… une rivière !'),
(5,'Les bananes de Mayotte','Bernard Plantin','bernard@plantin.fr','Chirongui','Mayotte','Mayotte','Malgré leur gout très amer, les bananes de Mayotte sont très utiliser pour des patisseries'),
(6,'Incendies dans la région','Janvier Mocktar','mocktar@janvier.fr','Avermes','Allier','Auvergne-Rhône-Alpes','Depuis peu, beaucoup d\'incendies se sont déclenchés mystérieusement après le passage du cirque Zavatta sur nos terres Nous demandons des explications auprès de l\'organisme responsable du cirque'),
(7,'zfsgetrdhyugki','Lolita','lolita@lo.fr','Ambrières','Marne','Grand Est','retsdhyjrdukitg');
/*!40000 ALTER TABLE `demande` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'TP_ticketing'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*M!100616 SET NOTE_VERBOSITY=@OLD_NOTE_VERBOSITY */;

-- Dump completed on 2026-01-27  9:57:47
