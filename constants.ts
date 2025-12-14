import { Sport } from './types';

export const SPORTS_DATA: Sport[] = [
  {
    id: 'kung-fu',
    name: 'Kung Fu',
    category: 'Martial Arts',
    description: 'A traditional Chinese martial art emphasizing fluid movement, strikes, and philosophy.',
    history: 'Originating in China, Kung Fu (Gongfu) refers to any study, learning, or practice that requires patience, energy, and time to complete.',
    basicMoves: ['Horse Stance (Ma Bu)', 'Front Kick', 'Palm Strike', 'Snake Creeps Down'],
    imageUrl: 'https://picsum.photos/800/600?random=1',
    difficulty: 'Advanced'
  },
  {
    id: 'karate',
    name: 'Karate',
    category: 'Martial Arts',
    description: 'A Japanese martial art featuring punching, kicking, knee strikes, elbow strikes, and open-hand techniques.',
    history: 'Developed in the Ryukyu Kingdom, specifically Okinawa, Karate is now a global sport and self-defense system.',
    basicMoves: ['Straight Punch (Choku Zuki)', 'Front Kick (Mae Geri)', 'Rising Block (Age Uke)', 'Roundhouse Kick'],
    imageUrl: 'https://picsum.photos/800/600?random=2',
    difficulty: 'Intermediate'
  },
  {
    id: 'football',
    name: 'Football',
    category: 'Team Sports',
    description: 'The world\'s most popular sport, played with a spherical ball between two teams of 11 players.',
    history: 'Modern football originated in Britain in the 19th century, though similar games existed earlier in history.',
    basicMoves: ['Passing', 'Dribbling', 'Shooting', 'Heading', 'Tackling'],
    imageUrl: 'https://picsum.photos/800/600?random=3',
    difficulty: 'Intermediate'
  },
  {
    id: 'dim-mak',
    name: 'Dim Mak',
    category: 'Martial Arts',
    description: 'An ancient martial arts technique associated with pressure points (Kyusho Jitsu). Often shrouded in legend.',
    history: 'Based on traditional Chinese medicine acupuncture points, Dim Mak ("Death Touch") is a study of striking vulnerable points.',
    basicMoves: ['Pressure Point Location', 'Energy Transfer (Fa Jin)', 'Precision Striking', 'Breath Control'],
    imageUrl: 'https://picsum.photos/800/600?random=4',
    difficulty: 'Advanced'
  },
  {
    id: 'badminton',
    name: 'Badminton',
    category: 'Outdoor Games',
    description: 'A racquet sport played using racquets to hit a shuttlecock across a net.',
    history: 'Developed in British India from the earlier game of battledore and shuttlecock.',
    basicMoves: ['Serve', 'Smash', 'Clear', 'Drop Shot'],
    imageUrl: 'https://picsum.photos/800/600?random=5',
    difficulty: 'Beginner'
  },
  {
    id: 'parkour',
    name: 'Parkour',
    category: 'Outdoor Games',
    description: 'A training discipline using movement that developed from military obstacle course training.',
    history: 'Developed in France by David Belle, focusing on efficiency and speed in traversing environments.',
    basicMoves: ['Roll', 'Precision Jump', 'Cat Leap', 'Wall Run'],
    imageUrl: 'https://picsum.photos/800/600?random=6',
    difficulty: 'Advanced'
  }
];