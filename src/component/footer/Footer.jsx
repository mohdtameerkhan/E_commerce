const footerSections = [
  {
    title: "Popular Categories",
    links: ["Men", "Women", "Kids", "Accessories", "Electronics"],
  },
  {
    title: "Customer Service",
    links: [
      "Contact Us",
      "Track Order",
      "Returns",
      "Shipping Info",
      "Help Center",
    ],
  },
  {
    title: "Quick Links",
    links: ["About Us", "Blog", "Careers", "Gift Cards", "Store Locator"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms & Conditions", "Cookie Policy", "Disclaimer"],
  },
  {
    title: "Follow Us",
    links: ["Facebook", "Instagram", "X (Twitter)", "LinkedIn", "YouTube"],
  },
];

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 px-6 text-center rounded-t-2xl mt-5 ">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
        
        {footerSections.map((section) => (
          <ul key={section.title}>
            <li className="font-bold text-white mb-4 border-b-amber-400">
              {section.title}
            </li>

            {section.links.map((link) => (
              <li
                key={link}
                className="mb-2 hover:text-white cursor-pointer transition"
              >
                {link}
              </li>
            ))}
          </ul>
        ))}
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © 2026 L2Legend. All Rights Reserved.
      </div>
    </footer>
  );
};