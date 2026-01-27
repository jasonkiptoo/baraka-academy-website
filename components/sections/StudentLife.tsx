import Card from '@/components/common/Card';
import { STUDENT_ACTIVITIES, STUDENT_LIFE_CARDS } from '@/lib/constants';
import { SectionTitle } from './About';

interface PhotoCardProps {
  title: string;
  description: string;
  svgContent: React.ReactNode;
}

function PhotoCard({ title, description, svgContent }: PhotoCardProps) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-4 relative h-52 sm:h-72 lg:h-80 border border-gray-200">
      <div className="w-full h-full">{svgContent}</div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-6 sm:p-8 text-white">
        <h3 className="text-base sm:text-xl font-bold mb-2">{title}</h3>
        <p className="text-sm sm:text-base opacity-95">{description}</p>
      </div>
    </div>
  );
}

// SVG Components
function ClassroomSVG() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <rect fill="#FAF7F2" width="400" height="400" />
      <rect fill="#8B6F47" y="300" width="400" height="100" />
      <rect fill="#e8e8e8" x="20" y="20" width="360" height="250" rx="10" />
      <rect fill="#2C2C2C" x="40" y="40" width="320" height="180" />
      <text x="200" y="130" fontSize="24" fill="white" textAnchor="middle" fontFamily="Arial">
        Excellence
      </text>
      <circle cx="100" cy="320" r="25" fill="#8B0000" />
      <rect x="85" y="345" width="30" height="40" fill="#8B0000" rx="5" />
      <circle cx="180" cy="320" r="25" fill="#8B0000" />
      <rect x="165" y="345" width="30" height="40" fill="#8B0000" rx="5" />
      <circle cx="260" cy="320" r="25" fill="#8B0000" />
      <rect x="245" y="345" width="30" height="40" fill="#8B0000" rx="5" />
      <circle cx="340" cy="320" r="25" fill="#8B0000" />
      <path d="M325 345 L355 345 L355 375 L325 375 Z" fill="#4169E1" opacity="0.7" />
      <rect x="327" y="347" width="6" height="26" fill="#505050" />
      <rect x="337" y="347" width="6" height="26" fill="#505050" />
      <rect x="347" y="347" width="6" height="26" fill="#505050" />
    </svg>
  );
}

function FootballSVG() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <rect fill="#228B22" width="400" height="400" />
      <rect fill="#90EE90" x="0" y="0" width="400" height="200" opacity="0.3" />
      <line x1="200" y1="0" x2="200" y2="400" stroke="white" strokeWidth="3" />
      <circle cx="200" cy="200" r="50" fill="none" stroke="white" strokeWidth="3" />
      <rect fill="white" x="10" y="150" width="15" height="100" />
      <rect fill="white" x="375" y="150" width="15" height="100" />
      <circle cx="120" cy="180" r="20" fill="#8B0000" />
      <rect x="110" y="200" width="20" height="35" fill="#8B0000" rx="3" />
      <rect x="108" y="235" width="24" height="30" fill="#505050" rx="3" />
      <circle cx="200" cy="210" r="15" fill="#FFD700" />
      <circle cx="280" cy="190" r="20" fill="#8B0000" />
      <rect x="270" y="210" width="20" height="35" fill="#8B0000" rx="3" />
      <rect x="268" y="245" width="24" height="30" fill="#505050" rx="3" />
      <circle cx="320" cy="250" r="20" fill="#8B0000" />
      <rect x="310" y="270" width="20" height="35" fill="#8B0000" rx="3" />
      <rect x="308" y="305" width="24" height="30" fill="#505050" rx="3" />
    </svg>
  );
}

function ChessSVG() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <rect fill="#D4A574" width="400" height="400" />
      <rect fill="#8B6F47" y="320" width="400" height="80" />
      <rect fill="#654321" x="80" y="200" width="240" height="120" rx="5" />
      <g transform="translate(130, 220)">
        <rect fill="white" x="0" y="0" width="20" height="20" />
        <rect fill="#2C2C2C" x="20" y="0" width="20" height="20" />
        <rect fill="white" x="40" y="0" width="20" height="20" />
        <rect fill="#2C2C2C" x="60" y="0" width="20" height="20" />
        <rect fill="#2C2C2C" x="0" y="20" width="20" height="20" />
        <rect fill="white" x="20" y="20" width="20" height="20" />
        <rect fill="#2C2C2C" x="40" y="20" width="20" height="20" />
        <rect fill="white" x="60" y="20" width="20" height="20" />
        <rect fill="white" x="0" y="40" width="20" height="20" />
        <rect fill="#2C2C2C" x="20" y="40" width="20" height="20" />
        <rect fill="white" x="40" y="40" width="20" height="20" />
        <rect fill="#2C2C2C" x="60" y="40" width="20" height="20" />
        <rect fill="#2C2C2C" x="0" y="60" width="20" height="20" />
        <rect fill="white" x="20" y="60" width="20" height="20" />
        <rect fill="#2C2C2C" x="40" y="60" width="20" height="20" />
        <rect fill="white" x="60" y="60" width="20" height="20" />
      </g>
      <circle cx="100" cy="180" r="25" fill="#8B0000" />
      <rect x="85" y="205" width="30" height="40" fill="#8B0000" rx="5" />
      <circle cx="300" cy="180" r="25" fill="#8B0000" />
      <rect x="285" y="205" width="30" height="40" fill="#8B0000" rx="5" />
    </svg>
  );
}

function AssemblySVG() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <rect fill="#87CEEB" width="400" height="200" />
      <circle cx="350" cy="50" r="40" fill="#FFD700" opacity="0.8" />
      <rect fill="#8B6F47" y="200" width="400" height="200" />
      <g transform="translate(50, 250)">
        <circle r="18" fill="#8B0000" />
        <rect x="-12" y="18" width="24" height="28" fill="#8B0000" rx="3" />
        <rect x="-14" y="46" width="28" height="25" fill="#505050" rx="3" />
      </g>
      <g transform="translate(120, 250)">
        <circle r="18" fill="#8B0000" />
        <path d="M-12 18 L12 18 L12 48 L-12 48 Z" fill="#4169E1" opacity="0.8" />
        <rect x="-10" y="20" width="5" height="26" fill="#505050" />
        <rect x="5" y="20" width="5" height="26" fill="#505050" />
      </g>
      <g transform="translate(190, 250)">
        <circle r="18" fill="#8B0000" />
        <rect x="-12" y="18" width="24" height="28" fill="#8B0000" rx="3" />
        <rect x="-14" y="46" width="28" height="25" fill="#505050" rx="3" />
      </g>
      <g transform="translate(260, 250)">
        <circle r="18" fill="#8B0000" />
        <path d="M-12 18 L12 18 L12 48 L-12 48 Z" fill="#4169E1" opacity="0.8" />
        <rect x="-10" y="20" width="5" height="26" fill="#505050" />
        <rect x="5" y="20" width="5" height="26" fill="#505050" />
      </g>
      <g transform="translate(330, 250)">
        <circle r="18" fill="#8B0000" />
        <rect x="-12" y="18" width="24" height="28" fill="#8B0000" rx="3" />
        <rect x="-14" y="46" width="28" height="25" fill="#505050" rx="3" />
      </g>
    </svg>
  );
}

export default function StudentLife() {
  return (
    <section id="life" className="py-20 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50/30 to-white">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Student Life & Culture"
          subtitle="Beyond academics - developing well-rounded, confident leaders"
        />

        {/* Photo Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-16 sm:mb-20 lg:mb-24">
          {STUDENT_ACTIVITIES.map((activity) => {
            const svgMap: { [key: string]: React.ReactNode } = {
              classroom: <ClassroomSVG />,
              football: <FootballSVG />,
              chess: <ChessSVG />,
              assembly: <AssemblySVG />,
            };

            return (
              <PhotoCard
                key={activity.id}
                title={activity.title}
                description={activity.description}
                svgContent={svgMap[activity.id]}
              />
            );
          })}
        </div>

        {/* Student Life Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          {STUDENT_LIFE_CARDS.map((card) => (
            <Card
              key={card.id}
              icon={card.icon}
              title={card.title}
              description={card.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
