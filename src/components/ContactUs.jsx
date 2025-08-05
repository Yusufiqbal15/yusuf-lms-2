// import { useState } from "react";

// const ContactUs = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const companydata = {
//     name: "Younus LMS",
//     address: "A 43, A Blcok, Sector 63, Noida, Uttar Pradesh 201301, India",
//     email: "contact@bhoomitechzone.com",
//     phone: "+91 98765 43210",
//     loc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0364955395266!2d77.37906452554247!3d28.62866827566684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef287f5311e9%3A0x66c6cbb28edcd647!2sBhoomi%20Techzone%20Pvt.%20Ltd.(BTPL)%20%7C%20Best%20Website%20Designing%20%26%20SEO%20Company%20in%20Noida%2C%20Delhi-NCR%2C%20India!5e0!3m2!1sen!2sin!4v1753784458169!5m2!1sen!2sin",
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Submitted:", formData);
//     // Add API call or email integration here
//     alert("Message submitted successfully!");
//     setFormData({ name: "", email: "", message: "" });
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-16 px-0 flex items-center justify-center">
//       <div className="w-full bg-white shadow-2xl px-0 py-10 flex flex-col gap-12">
//         {/* Header Section */}
//         <div className="text-center">
//           <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
//             Get in Touch! <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">We're here to help</span>
//           </h2>
//           <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
//             We'd love to hear from you. Whether you have a question about our services, need support, or just want to say hello, feel free to reach out.
//           </p>
//         </div>

//         {/* Company Info & Map Layout */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
//           {/* Company Info */}
//           <div className="flex flex-col justify-center bg-gradient-to-br from-blue-100 via-white to-green-100 p-8 shadow-xl border border-blue-100">
//             <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-3">
//               {companydata.name}
//             </h3>
//             <p className="text-gray-700 text-lg leading-relaxed mb-4">
//               <span className="font-semibold">Address:</span> {companydata.address}
//             </p>
//             <p className="text-gray-700 text-lg leading-relaxed">
//               <span className="font-semibold">Email:</span> {companydata.email}
//             </p>
//             <p className="text-gray-700 text-lg leading-relaxed">
//               <span className="font-semibold">Phone:</span> {companydata.phone}
//             </p>
//           </div>

//           {/* Google Map */}
//           <div className="w-full h-80 lg:h-auto overflow-hidden shadow-xl border-2 border-blue-100">
//             <iframe
//               src={companydata.loc}
//               width="100%"
//               height="100%"
//               style={{ border: 0 }}
//               allowFullScreen=""
//               loading="lazy"
//               referrerPolicy="no-referrer-when-downgrade"
//               title="Company Location on Google Maps"
//             ></iframe>
//           </div>
//         </div>

//         {/* Query Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="space-y-7 bg-gradient-to-br from-blue-50 via-white to-green-50 p-10 shadow-xl border border-blue-100"
//         >
//           <h3 className="text-3xl font-bold text-gray-900 text-center mb-6">
//             Send Us a Message
//           </h3>
//           <div className="grid md:grid-cols-2 gap-6">
//             <input
//               type="text"
//               name="name"
//               placeholder="Your Name"
//               value={formData.name}
//               onChange={handleChange}
//               required
//               className="w-full p-4 border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out text-lg text-gray-800 bg-white"
//             />
//             <input
//               type="email"
//               name="email"
//               placeholder="Your Email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               className="w-full p-4 border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out text-lg text-gray-800 bg-white"
//             />
//           </div>
//           <textarea
//             name="message"
//             placeholder="Your Message"
//             rows="6"
//             value={formData.message}
//             onChange={handleChange}
//             required
//             className="w-full p-4 border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out text-lg text-gray-800 bg-white resize-y"
//           ></textarea>
//           <div className="text-center w-full">
//             <button
//               type="submit"
//               className="bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-lg text-white shadow-lg px-6 py-3 w-fit tracking-wide cursor-pointer font-bold transition duration-200"
//             >
//               Submit Message
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ContactUs;



import { useState } from "react";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '', type: '' });

  const companydata = {
    name: "Younus LMS",
    address: "A 43, A Blcok, Sector 63, Noida, Uttar Pradesh 201301, India",
    email: "contact@bhoomitechzone.com",
    phone: "+91 98765 43210",
    loc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0364955395266!2d77.37906452554247!3d28.62866827566684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cef287f5311e9%3A0x66c6cbb28edcd647!2sBhoomi%20Techzone%20Pvt.%20Ltd.(BTPL)%20%7C%20Best%20Website%20Designing%20%26%20SEO%20Company%20in%20Noida%2C%20Delhi-NCR%2C%20India!5e0!3m2!1sen!2sin!4v1753784458169!5m2!1sen!2sin",
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const showMessage = (title, message, type) => {
    setModalContent({ title, message, type });
    setShowModal(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const formData = new FormData(event.target);
      formData.append("access_key", "88ed6c33-c6b5-43b7-bcc5-8dc00748c544");

      const object = Object.fromEntries(formData);
      const json = JSON.stringify(object);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        console.log("Success", res);
        showMessage(
          "Message Sent Successfully! ✅",
          `Thank you ${formData.name}! Your message has been sent to mohdsoyeb002@gmail.com. We'll get back to you soon!`,
          "success"
        );
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error('Web3Forms submission failed');
      }

    } catch (error) {
      console.error('Email sending failed:', error);
      
      // Create mailto link as fallback
      const subject = encodeURIComponent(`Contact Form Message from ${formData.name}`);
      const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\n---\nSent from Younus LMS Contact Form`);
      const mailtoLink = `mailto:mohdsoyeb002@gmail.com?subject=${subject}&body=${body}`;
      
      showMessage(
        "Please Send Via Email 📧",
        `Automatic sending failed. Please send your message directly:

Name: ${formData.name}
Email: ${formData.email}
Message: ${formData.message}

Send to: mohdsoyeb002@gmail.com

Click below to open your email client automatically.`,
        "error"
      );
      
      // Automatically open email client after 2 seconds
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 2000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-16 px-0 flex items-center justify-center">
      <div className="w-full bg-white shadow-2xl px-0 py-10 flex flex-col gap-12">
        {/* Header Section */}
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
            Get in Touch! <span className="bg-gradient-to-r from-blue-500 to-green-400 bg-clip-text text-transparent">We're here to help</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto">
            We'd love to hear from you. Whether you have a question about our services, need support, or just want to say hello, feel free to reach out.
          </p>
        </div>

        {/* Company Info & Map Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Company Info */}
          <div className="flex flex-col justify-center bg-gradient-to-br from-blue-100 via-white to-green-100 p-8 shadow-xl border border-blue-100">
            <h3 className="text-2xl md:text-3xl font-bold text-blue-700 mb-3">
              {companydata.name}
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              <span className="font-semibold">Address:</span> {companydata.address}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              <span className="font-semibold">Email:</span> {companydata.email}
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              <span className="font-semibold">Phone:</span> {companydata.phone}
            </p>
          </div>

          {/* Google Map */}
          <div className="w-full h-80 lg:h-auto overflow-hidden shadow-xl border-2 border-blue-100">
            <iframe
              src={companydata.loc}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Company Location on Google Maps"
            ></iframe>
          </div>
        </div>

        {/* Query Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-7 bg-gradient-to-br from-blue-50 via-white to-green-50 p-10 shadow-xl border border-blue-100"
        >
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-6">
            Send Us a Message
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full p-4 border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out text-lg text-gray-800 bg-white"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full p-4 border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out text-lg text-gray-800 bg-white"
            />
          </div>
          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full p-4 border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-200 ease-in-out text-lg text-gray-800 bg-white resize-y"
          ></textarea>
          <div className="text-center w-full">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600 text-lg text-white shadow-lg px-6 py-3 w-fit tracking-wide font-bold transition duration-200 ${
                isSubmitting 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'cursor-pointer hover:shadow-xl'
              }`}
            >
              {isSubmitting ? 'Sending...' : 'Submit Message'}
            </button>
          </div>
        </form>
        
        {/* Modal for messages */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6">
              <div className="text-center">
                <h3 className={`text-xl font-bold mb-4 ${
                  modalContent.type === 'success' ? 'text-green-600' : 
                  modalContent.type === 'error' ? 'text-red-600' : 
                  'text-blue-600'
                }`}>
                  {modalContent.title}
                </h3>
                <p className="text-gray-700 whitespace-pre-line mb-6 text-left">
                  {modalContent.message}
                </p>
                <button
                  onClick={() => setShowModal(false)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactUs;