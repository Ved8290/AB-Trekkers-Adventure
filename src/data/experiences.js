import rajgadImg from '../assets/images/rajgad.jpg';
import aadraiImg from '../assets/images/aadrai.jpg';
import nanemachiImg from '../assets/images/nanemachi.jpg';
import campingImg from '../assets/images/camping.jpg';
import tailbailaImg from '../assets/images/tailbaila.jpg';
import stargazingImg from '../assets/images/stargazing.jpg';
import raigadImg from '../assets/images/raigad.jpg';
import groupImg from '../assets/images/group-trek.jpg';

export const EXPERIENCES = [
  {
    id: 'fort-treks',
    title: 'Fort Treks',
    description: 'Explore historical forts, mountain trails and Maratha heritage.',
    image: rajgadImg,
    alt: 'Ancient stone fortification walls of Rajgad Fort along a green Sahyadri mountain ridge at sunrise',
    filterCategory: 'Fort Treks'
  },
  {
    id: 'jungle-treks',
    title: 'Jungle Treks',
    description: 'Discover dense forests and offbeat wilderness trails.',
    image: aadraiImg,
    alt: 'Trekkers walking through misty monsoon forest canopy during Aadrai Jungle Trek',
    filterCategory: 'Jungle & Waterfall Treks'
  },
  {
    id: 'waterfall-adventures',
    title: 'Waterfall Adventures',
    description: 'Experience waterfalls, forest trails and natural beauty.',
    image: nanemachiImg,
    alt: 'Nanemachi monsoon waterfall cascading into an emerald rocky pool',
    filterCategory: 'Jungle & Waterfall Treks'
  },
  {
    id: 'camping',
    title: 'Camping',
    description: 'Enjoy lakeside camping, night camping and outdoor stays.',
    image: campingImg,
    alt: 'Canvas camping tents illuminated by twilight beside a calm Sahyadri lake',
    filterCategory: 'Special Adventures'
  },
  {
    id: 'rock-climbing',
    title: 'Rock Climbing & Rappelling',
    description: 'Experience technical outdoor adventure activities.',
    image: tailbailaImg,
    alt: 'Rock climber rappelling down the dramatic twin basalt cliffs of Tailbaila',
    filterCategory: 'Special Adventures'
  },
  {
    id: 'stargazing',
    title: 'Stargazing',
    description: 'Explore night skies and meteor shower experiences.',
    image: stargazingImg,
    alt: 'Milky Way night sky shining over glowing tents on a Sahyadri ridge',
    filterCategory: 'Special Adventures'
  },
  {
    id: 'historical-tours',
    title: 'Historical Study Tours',
    description: "Learn about Maharashtra's forts, history and heritage.",
    image: raigadImg,
    alt: 'Historic Maratha stone arches and ruins on Raigad Fort plateau',
    filterCategory: 'Fort Treks'
  },
  {
    id: 'corporate-adventures',
    title: 'Corporate Adventures',
    description: 'Group outings, team-building activities and outdoor experiences.',
    image: groupImg,
    alt: 'Organized trekking group following a trek leader across a misty Sahyadri ridge',
    filterCategory: 'All'
  }
];
