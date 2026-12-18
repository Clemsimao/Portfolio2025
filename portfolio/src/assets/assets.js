import vscode from './vscode.png';
import github from './github.png';
import figma from './figma.png';
import git from './git.png';
import docker from './docker.png';
import postgresql from './postgresql.svg';
// TODO (Clément) : photo de 316 px, un peu juste pour le portrait de « À propos » (300 px affichés,
// 600 en écran dense). Remplacer par une version d'au moins 600 x 600 px, même nom de fichier.
import profile_img from './profile-img.png';
import hand_icon from './hand-icon.png';

export const assets = { profile_img, hand_icon };

// Les quatre projets retenus. `scene` choisit le visuel dessiné en CSS (globals.css, classes .p-*).
export const workData = [
    {
        id: 'skroll',
        title: 'Skroll',
        description: 'Jeu de soirée entre amis · Flutter, Firebase',
        etat: 'En développement',
    },
    {
        id: 'flam',
        title: 'Flamingo Hustle',
        description: 'Jeu mobile à un seul bouton · React Native, Expo',
        etat: 'En développement',
    },
    {
        id: 'cine',
        title: 'CinéPick',
        description: 'Les séances du cinéma le plus proche · React, PWA',
        lien: 'https://cinepick-8d952.web.app',
    },
    {
        id: 'track',
        title: 'Trackly',
        description: 'Jeux, séries, films et livres au même endroit · NestJS, PWA',
        etat: 'V1 en cours',
    },
];

export const infoList = [
    { icone: 'code', title: 'Langages', description: 'Dart, TypeScript, JavaScript, React, Node' },
    { icone: 'formation', title: 'Formations', description: 'Mastère cybersécurité, titre CDA niveau 6' },
    { icone: 'mobile', title: 'Projets', description: 'Apps mobiles, jeux et applications web' },
];

export const toolsData = [
    { nom: 'VS Code', icone: vscode },
    { nom: 'Figma', icone: figma },
    { nom: 'PostgreSQL', icone: postgresql },
    { nom: 'Docker', icone: docker },
    { nom: 'GitHub', icone: github, inverser: true },
    { nom: 'Git', icone: git },
];
