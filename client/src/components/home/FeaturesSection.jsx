import { motion } from "framer-motion";
import {
  FaTruck,
  FaShieldAlt,
  FaUndoAlt,
  FaHeadset,
} from "react-icons/fa";

const features = [
  {
    icon: <FaTruck />,
    title: "Free Shipping",
    description: "Free delivery on orders over $100.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Payment",
    description: "100% secure payments with Stripe.",
  },
  {
    icon: <FaUndoAlt />,
    title: "Easy Returns",
    description: "7-day hassle-free return policy.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    description: "Our team is always here to help.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              transition={{
                duration: 0.25,
              }}
              className="bg-gray-50 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-6">

                {feature.icon}

              </div>

              <h3 className="text-xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {feature.description}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;