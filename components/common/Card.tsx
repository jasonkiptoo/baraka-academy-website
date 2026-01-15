interface CardProps {
  icon: string;
  title: string;
  description: string;
}

export default function Card({ icon, title, description }: CardProps) {
  return (
    <div className="bg-amber-50 px-8 py-10 rounded-3xl transition-all duration-300 border-2 border-transparent hover:border-yellow-600 hover:shadow-xl hover:-translate-y-2.5">
      <h3 className="text-red-800 text-2xl font-bold mb-4 flex items-center gap-2">
        <span className="text-3xl">{icon}</span>
        {title}
      </h3>
      <p className="text-gray-700 leading-relaxed">{description}</p>
    </div>
  );
}
