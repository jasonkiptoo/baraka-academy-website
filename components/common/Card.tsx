interface CardProps {
  icon: string;
  title: string;
  description: string;
}

export default function Card({ icon, title, description }: CardProps) {
  return (
    <div className="bg-white rounded-2xl px-6 sm:px-8 py-10 sm:py-12 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 border border-gray-200 hover:border-red-200 backdrop-blur-sm">
      <div className="text-center">
        <span className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-red-50 to-amber-50 text-3xl sm:text-4xl mb-4">
          {icon}
        </span>
        <h3 className="text-red-800 text-xl sm:text-2xl font-bold mb-3 sm:mb-4">
          {title}
        </h3>
        <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
          {description}
        </p>
      </div>
    </div>
  );
}
