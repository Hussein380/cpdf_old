import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TeamMemberCard from '../components/TeamMemberCard';
import fn from '../assets/fn.jpeg';
import kz from '../assets/kz.jpeg';
import frank from '../assets/frankline_okubo.jpeg';
import lorine from '../assets/lorine.jpeg';
import winnie from '../assets/winnie.jpeg';
import dalton from '../assets/musumba.jpeg';
import momanyi from '../assets/momanyi.jpeg';
import vivian from '../assets/vivian.jpeg';
import ken from '../assets/ken.jpeg';
import george from '../assets/george.jpeg';
import dalton1 from '../assets/dalton.jpeg';
import ruth from '../assets/bolo.jpeg';
import judy from '../assets/judy.jpeg';
import luis from '../assets/luis.jpg';
import dorcas from '../assets/dorcas.jpeg';
import eu from '../assets/githu.jpeg';

const teamMembers = [
  {
    name: "Fanuel Kataka Amanya",
    role: "Executive Director / CEO",
    image: fn,
    description:
      "Fanuel leads CPDF with a vision for fostering democratic values and empowering young people to engage in civic matters.",
  },
  {
    name: "Eugene Githu Mwangi",
    role: "Head of Programmes & Resource Mobilisation, Operations & Research",
    image: eu,
    description:
      "Eugene oversees programmes, resource mobilisation, operations, and research to strengthen CPDF’s strategic impact.",
  },
  {
    name: "Ruth Bolo",
    role: "Deputy Executive Director, International Relations",
    image: ruth,
    description:
      "Ruth builds and manages CPDF’s international relations while supporting executive leadership.",
  },
  {
    name: "Dorcas Khamonyi",
    role: "Head of Communications",
    image: dorcas,
    description:
      "Dorcas leads CPDF’s communications, public relations, and digital outreach strategies.",
  },
  {
    name: "Momanyi Mang’abo Joshua",
    role: "Director, Governance, Legal Affairs & Strategic Partnerships",
    image: momanyi,
    description:
      "Joshua ensures compliance with legal frameworks and leads strategic partnerships and governance initiatives.",
  },
  {
    name: "Ken Babu",
    role: "Secretary General",
    image: ken,
    description:
      "Ken coordinates organizational direction and serves as the Secretary General of CPDF.",
  },
  {
    name: "Vivian Nyaminsa",
    role: "Head of Secretariat, Youth League",
    image: vivian,
    description:
      "Vivian leads the Youth League Secretariat, ensuring youth voices are represented and empowered within CPDF.",
  },
  {
    name: "Judith Oyoo",
    role: "Secretary, Special Interest Group",
    image: judy,
    description:
      "Judith coordinates initiatives that focus on advancing special interest groups within CPDF.",
  },
  {
    name: "Edward Owiny",
    role: "2nd Deputy Director, Political Engagement & Intergovernmental Affairs",
    image: kz,
    description:
      "Edward drives political engagement strategies and fosters intergovernmental collaborations.",
  },
  {
    name: "Dalton Musumba",
    role: "Research, Monitoring & Evaluation (M&E) Officer",
    image: dalton,
    description:
      "Dalton tracks project progress and impact, ensuring continuous improvement.",
  },
  {
    name: "Winnie Masiga",
    role: "Administrative Officer",
    image: winnie,
    description:
      "Winnie ensures smooth office operations, logistics, and procurement.",
  },
  {
    name: "Dalton Mutaki",
    role: "HR Manager / Officer",
    image: dalton1,
    description:
      "Dalton oversees recruitment, staff welfare, and training.",
  },
  {
    name: "Luis Wafula",
    role: "IT Officer",
    image: luis,
    description:
      "Luis maintains CPDF's technology infrastructure.",
  },
  {
    name: "Frankline Okubo",
    role: "Social Media Manager",
    image: frank,
    description:
      "Frankline manages CPDF’s online presence and content creation.",
  },
  {
    name: "Laureen Omula",
    role: "Volunteer Coordinator",
    image: lorine,
    description:
      "Laureen manages volunteer recruitment and activities.",
  },
  {
    name: "George Asino",
    role: "Creative Content Producer",
    image: george,
    description:
      "George produces creative content to enhance CPDF’s communication strategies.",
  },
];

const Team = () => {
  return (
    <>
      <Navbar />
      <div className="container mx-auto py-10">
        <h1 className="text-3xl font-bold text-center mb-8">Meet Our Team</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member, index) => (
            <TeamMemberCard
              key={index}
              name={member.name}
              role={member.role}
              image={member.image}
              description={member.description}
            />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Team;
