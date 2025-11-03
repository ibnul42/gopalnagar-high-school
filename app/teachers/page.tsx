import React from "react";
import { Briefcase, Mail, Phone, Loader2 } from "lucide-react";
import Image from "next/image";

// Sample data for teachers in Bangla
const teachers = [
  {
    name: "মুহাম্মদ ফাহিম উদ্দিন",
    designation: "প্রধান শিক্ষক (ভারপ্রাপ্ত)",
    subject: "বাংলা",
    email: "fahim.uddin@example.com",
    phone: "০১৭০০-১১২২৩৩",
    imageUrl: "https://placehold.co/150x150/004d40/ffffff?text=F+U", // Placeholder URL
  },
  {
    name: "তাসমিয়া সুলতানা",
    designation: "সহকারী শিক্ষক",
    subject: "গণিত ও বিজ্ঞান",
    email: "tasmiya.sultana@example.com",
    phone: "০১৭০০-৪৫৬৭৮৯",
    imageUrl: "https://placehold.co/150x150/8bc34a/000000?text=T+S", // Placeholder URL
  },
  {
    name: "আব্দুল হাই",
    designation: "সহকারী শিক্ষক",
    subject: "সমাজ বিজ্ঞান",
    email: "abdul.hai@example.com",
    phone: "০১৭০০-৯৮৭৬৫৪",
    imageUrl: "https://placehold.co/150x150/1976d2/ffffff?text=A+H", // Placeholder URL
  },
  {
    name: "শাবানা খাতুন",
    designation: "সহকারী শিক্ষক",
    subject: "ইংরেজি",
    email: "shabana.khatun@example.com",
    phone: "০১৭০০-২৩৪৫৬৭",
    imageUrl: "https://placehold.co/150x150/e91e63/ffffff?text=S+K", // Placeholder URL
  },
  // Add more teachers here
];

const TeachersPage: React.FC = () => {
  return (
    <>
      <div className="min-h-screen bg-gray-50 pb-16">
        {/* Header Section */}
        <div className="bg-blue-50/50 pt-16 pb-20 text-center shadow-lg">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl font-extrabold text-blue-900 mb-2">
              আমাদের শিক্ষক পরিচিতি
            </h1>
            <p className="text-lg text-gray-600">
              মেধাবী ও অভিজ্ঞ শিক্ষকদের মাধ্যমে আমাদের শিক্ষার্থীদের জ্ঞান ও
              মূল্যবোধের আলোয় আলোকিত করা হয়।
            </p>
          </div>
        </div>

        {/* Teachers Grid */}
        <div className="container mx-auto px-4 mt-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {teachers.map((teacher, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 p-6 flex flex-col items-center border-t-4 border-blue-600"
              >
                {/* Teacher Image */}
                <div className="mb-4">
                  <Image
                    width={500}
                    height={500}
                    src={teacher.imageUrl}
                    alt={teacher.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-gray-200 shadow-md"
                  />
                </div>

                {/* Teacher Info */}
                <h2 className="text-xl font-bold text-gray-800 text-center mb-1">
                  {teacher.name}
                </h2>
                <p className="text-blue-600 font-medium text-center mb-3 flex items-center">
                  <Briefcase className="w-4 h-4 mr-2" />
                  {teacher.designation}
                </p>
                <p className="text-md text-gray-600 font-semibold mb-4 border-b pb-2 w-full text-center">
                  বিষয়: {teacher.subject}
                </p>

                {/* Contact Info */}
                <div className="space-y-2 w-full mb-4">
                  <div className="flex items-center text-sm text-gray-700">
                    <Mail className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                    <span className="truncate">{teacher.email}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-700">
                    <Phone className="w-4 h-4 text-green-600 mr-3 flex-shrink-0" />
                    <span>{teacher.phone}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center p-6 bg-blue-50 rounded-lg shadow-inner">
            <p className="text-lg text-blue-800 font-medium">
              আপনি যদি কোনো নির্দিষ্ট শিক্ষকের সাথে যোগাযোগ করতে চান, তবে উপরে
              দেওয়া ইমেল বা ফোন নম্বর ব্যবহার করতে পারেন।
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TeachersPage;
