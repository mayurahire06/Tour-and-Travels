import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldAlt,
  faGlobe,
  faUserFriends,
  faMapMarkedAlt,
  faMousePointer,
  faHeadset,
} from "@fortawesome/free-solid-svg-icons";

const WhyChooseUs = () => {
  const features = [
    {
      icon: faShieldAlt,
      title: "Safe Travels",
      description: "100% verified partners & COVID-safe protocols",
    },
    {
      icon: faGlobe,
      title: "Hassle-Free Holidays",
      description:
        "All travel needs taken care of - comfortable hotels, convenient transfers, varied sightseeing options and delectable meals",
    },
    {
      icon: faUserFriends,
      title: "Tailor-Made Packages",
      description:
        "From honeymoon packages to exclusive tours for families, solo travelers, and the young at heart",
    },
    {
      icon: faMapMarkedAlt,
      title: "Diverse Destinations",
      description:
        "From popular spots like Goa and Kerala to offbeat adventures in Ladakh and Northeast India",
    },
    {
      icon: faMousePointer,
      title: "Easy Booking",
      description:
        "User-friendly website makes planning and booking your ideal holiday simple at the click of a button",
    },
    {
      icon: faHeadset,
      title: "Expert Support",
      description:
        "Chat with our travel experts for immediate assistance and personalized recommendations",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="pt-8 pb-8 text-center text-4xl font-bold">
          Why ExploreEase?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center">
          {features.map((feature, index) => (
            <div key={index} className="p-6">
              <FontAwesomeIcon
                icon={feature.icon}
                className="text-blue-600 text-5xl mb-4"
              />
              <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
