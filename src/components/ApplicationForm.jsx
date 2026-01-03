import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import headerPhoto1 from "../assets/images/header-photo-1.jpg";
import headerPhoto2 from "../assets/images/header-photo-2.png";
import Selomon from "../assets/images/Selomon.jpg";
import Emily from "../assets/images/emily.jpg";
import Daniel from "../assets/images/daniel.jpg";
import acknowledgment from "../assets/images/acknowledgement.jpg";

const ApplicationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const [submissionStatus, setSubmissionStatus] = useState(null);

  const onSubmit = async (data) => {
    try {
      setSubmissionStatus("submitting");
      // Adjust URL to match your backend port
      await axios.post("https://my-drop-backend.onrender.com/api/applications", data);
      setSubmissionStatus("success");
      reset();
    } catch (error) {
      console.error(error);
      setSubmissionStatus("error");
    }
  };

  const SectionTitle = ({ title, amharic }) => (
    <div className="mb-6 border-b pb-2">
      <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      {amharic && (
        <h3 className="text-md text-gray-600 font-medium">{amharic}</h3>
      )}
    </div>
  );

  const InputField = ({
    label,
    amharic,
    name,
    type = "text",
    required,
    validation = {},
  }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {amharic && <span className="text-gray-500">/ {amharic}</span>}
      </label>
      <input
        type={type}
        {...register(name, {
          required: required ? "This field is required" : false,
          ...validation,
        })}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      {errors[name] && (
        <span className="text-red-500 text-xs">
          {errors[name].message || "Required"}
        </span>
      )}
    </div>
  );

  const NestedInput = ({ label, amharic, name, parent }) => (
    <InputField
      label={label}
      amharic={amharic}
      name={`${parent}.${name}`}
      required
    />
  );

  // Map interviewer names to their images
  const interviewerImages = {
    "Selomon Teferi": Selomon,
    "Emily White": Emily,
    "Daniel Abateneh": Daniel,
  };

  return (
    <div className="rounded-lg shadow-lg p-8 max-w-4xl mx-auto bg-white bg-opacity-95">
        {submissionStatus === "success" ? (
          <div
            className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6"
            role="alert"
          >
            <p className="font-bold">Success!</p>
            <p>
              Your application has been submitted successfully. We will follow
              up shortly.
            </p>
            <button
              onClick={() => setSubmissionStatus(null)}
              className="mt-4 text-green-700 underline hover:text-green-900"
            >
              Submit another application
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            {submissionStatus === "error" && (
              <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6">
                <p className="font-bold">Error</p>
                <p>
                  Something went wrong. Please check your connection and try
                  again.
                </p>
              </div>
            )}

            {/* Section 1: Identity */}
            <div className="mb-8 text-center border-b pb-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                🇨🇦 Canada Embassy Application Form 🇨🇦
              </h2>
              <div className="flex justify-center gap-4 mb-4 flex-wrap">
                <img
                  src={headerPhoto1}
                  alt="Canada Embassy"
                  className="max-w-xs h-auto rounded-lg shadow-md border border-gray-200"
                />
                <img
                  src={headerPhoto2}
                  alt="Canada Embassy"
                  className="max-w-xs h-auto rounded-lg shadow-md border border-gray-200"
                />
              </div>
            </div>
            <SectionTitle title="Register Identity" amharic="የተመዝጋቢው ማንነት" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="First Name"
                amharic="ስም"
                name="firstName"
                required
              />
              <InputField
                label="Middle Name"
                amharic="የአባት ስም"
                name="middleName"
                required
              />
              <InputField
                label="Last Name"
                amharic="የአያት ስም"
                name="lastName"
                required
              />
              <InputField label="Email" name="email" type="email" required />
              <InputField label="Phone Number" name="phone" required />
              <InputField
                label="Date Of Birth"
                amharic="የትውልድ ቀን"
                name="dob"
                type="date"
                required
              />
            </div>

            <div className="mt-4">
              <h4 className="text-lg font-semibold text-gray-700 mb-2 border-l-4 border-blue-500 pl-2">
                Address / አድራሻ
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <NestedInput
                  label="Kebele"
                  amharic="ቀበሌ"
                  name="kebele"
                  parent="address"
                />
                <NestedInput
                  label="Home NO"
                  amharic="የቤት ቁጥር"
                  name="homeNumber"
                  parent="address"
                />
                <NestedInput
                  label="City"
                  amharic="ከተማ"
                  name="city"
                  parent="address"
                />
                <NestedInput
                  label="State"
                  amharic="ክልል"
                  name="state"
                  parent="address"
                />
                <NestedInput
                  label="ID(Passport) NO"
                  amharic="የመታወቂያ(የፓስፖርት)ቁጥር"
                  name="passportNumber"
                  parent="address"
                />
                <NestedInput
                  label="Nationality"
                  amharic="ዜግነት"
                  name="nationality"
                  parent="address"
                />
              </div>
            </div>

            {/* Section 2 & 3: Respondent */}
            <div className="mt-8">
              <SectionTitle title="Nearest Respondent" amharic="የቅርብ ጊዜ ተጠሪ" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <NestedInput
                  label="First Name"
                  amharic="ስም"
                  name="firstName"
                  parent="respondent"
                />
                <NestedInput
                  label="Last Name"
                  amharic="የአባት ስም"
                  name="lastName"
                  parent="respondent"
                />
              </div>

              <h4 className="text-lg font-semibold text-gray-700 mt-4 mb-2 border-l-4 border-blue-500 pl-2">
                Address / አድራሻ
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <NestedInput
                  label="Kebele"
                  amharic="ቀበሌ"
                  name="kebele"
                  parent="respondent.address"
                />
                <NestedInput
                  label="Home NO"
                  amharic="የቤት ቁጥር"
                  name="homeNumber"
                  parent="respondent.address"
                />
                <NestedInput
                  label="City"
                  amharic="ከተማ"
                  name="city"
                  parent="respondent.address"
                />
                <NestedInput
                  label="State"
                  amharic="ክልል"
                  name="state"
                  parent="respondent.address"
                />
                <NestedInput
                  label="ID(Passport) NO"
                  amharic="የመታወቂያ(የፓስፖርት)ቁጥር"
                  name="passportNumber"
                  parent="respondent.address"
                />
                <NestedInput
                  label="Nationality"
                  amharic="ዜግነት"
                  name="nationality"
                  parent="respondent.address"
                />
              </div>
            </div>

            {/* Section 4: Questions */}
            <div className="mt-8">
              <SectionTitle title="Questions?" amharic="ይጠይቁን" />
              <div className="bg-gray-50 p-4 rounded-md border border-gray-200">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Response Type
                </label>
                <select
                  {...register("question.type")}
                  className="w-full px-3 py-2 border rounded-md mb-3"
                >
                  <option value="Text">Text</option>
                  <option value="Video">Video (URL)</option>
                  <option value="Audio">Audio (URL)</option>
                </select>

                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content / Question
                </label>
                <textarea
                  {...register("question.content")}
                  rows="3"
                  className="w-full px-3 py-2 border rounded-md"
                  placeholder="Enter your question or paste a link here..."
                ></textarea>
              </div>
            </div>

            {/* Section 5: Interviewer */}
            <div className="mt-8">
              <SectionTitle
                title="Interviewer Selection"
                amharic="ቃለ መጠይቅ ሰራተኛ"
              />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["Selomon Teferi", "Emily White", "Daniel Abateneh"].map(
                  (name) => (
                    <label
                      key={name}
                      className="flex flex-col items-center border-2 border-gray-300 p-4 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-500 transition"
                    >
                      <input
                        type="radio"
                        value={name}
                        {...register("interviewer", {
                          required: "Please select an interviewer",
                        })}
                        className="mb-3 text-blue-600 focus:ring-blue-500"
                      />
                      <img
                        src={interviewerImages[name]}
                        alt={name}
                        className="w-32 h-32 object-cover rounded-full mb-3 border-2 border-gray-200"
                      />
                      <span className="text-gray-900 font-medium text-center">
                        {name}
                      </span>
                    </label>
                  )
                )}
              </div>
              {errors.interviewer && (
                <p className="text-red-500 text-xs mt-2">
                  {errors.interviewer.message}
                </p>
              )}
            </div>

            {/* Acknowledgment and About Us */}
            <div className="mt-8 space-y-6">
              <SectionTitle title="Acknowledgment" amharic="የእውቅና ማስረጃዎች" />
              <div className="mb-6">
                <img
                  src={acknowledgment}
                  alt="Acknowledgment Certificate"
                  className="w-full max-w-2xl mx-auto rounded-lg shadow-md border border-gray-200"
                />
              </div>

              <SectionTitle
                title="About Our Travel Agency"
                amharic="ስለ የእኛ የጉዞ ድርጅት"
              />
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <p className="text-gray-700 leading-relaxed">
                  At our Company, we specialize in providing comprehensive
                  consultancy and travel solutions designed to enhance both
                  business efficiency and travel experiences. Our dual expertise
                  allows us to support clients in achieving their strategic
                  goals while also offering exceptional travel services. With a
                  team of seasoned professionals and a commitment to excellence,
                  we deliver tailored solutions that meet the unique needs of
                  our diverse clientele.
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 border-l-4 border-blue-500 pl-3">
                  Our Vision
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Our vision is to be the premier agency recognized for our
                  innovative consultancy services and unparalleled travel
                  experiences. We aim to be the trusted partner that businesses
                  rely on for strategic guidance and individuals turn to for
                  memorable journeys, all while setting new standards in both
                  fields.
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 border-l-4 border-blue-500 pl-3">
                  Our Mission
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Our mission is to deliver insightful consultancy services that
                  drive business growth and provide travel solutions that enrich
                  lives. We are dedicated to understanding our clients'
                  objectives, whether they seek strategic business improvements
                  or unforgettable travel adventures, and delivering results
                  that exceed expectations.
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 border-l-4 border-blue-500 pl-3">
                  Why Choose Us?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Choose our Company for our unique blend of consultancy and
                  travel expertise. We offer a one-stop solution for both your
                  business and travel needs, ensuring a seamless experience and
                  exceptional outcomes. Our commitment to personalized service,
                  attention to detail, and deep industry knowledge sets us apart
                  as your ideal partner for achieving your goals and exploring
                  new horizons.
                </p>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 border-l-4 border-blue-500 pl-3 underline">
                  Our Team
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Our team consists of experienced consultants and travel
                  experts who bring a wealth of knowledge and passion to their
                  work. With backgrounds spanning various industries and a love
                  for discovering new destinations, our professionals are
                  dedicated to providing top-notch service and tailored
                  solutions. We work collaboratively to ensure that every aspect
                  of your consultancy needs and travel experiences is handled
                  with care and expertise.
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-10">
              <button
                type="submit"
                disabled={submissionStatus === "submitting"}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg transition duration-200 transform hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-lg"
              >
                {submissionStatus === "submitting" ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        )}
    </div>
  );
};

export default ApplicationForm;
