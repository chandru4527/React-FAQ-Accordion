import React, { useState } from 'react'

import { FaChevronUp, FaChevronDown, FaLightbulb } from 'react-icons/fa'

export const Accordion = () => {

  const [openindex, setOpenindex] = useState(null)


  const faqData = [
    {
      question: "What is full-stack development?",
      answer:
        "Full-stack development means working on both the front end and back end of a web application. A full-stack developer can build user interfaces, manage databases, create APIs, and connect everything together.",
    },
    {
      question: "What is the difference between front end and back end?",
      answer:
        "Front end is the part users see and interact with in the browser using HTML, CSS, and JavaScript. Back end handles server logic, authentication, databases, and API requests behind the scenes.",
    },
    {
      question: "Why are APIs important in full-stack development?",
      answer:
        "APIs allow the front end and back end to communicate. The front end sends requests, and the back end responds with data from the server or database.",
    },
    {
      question: "What database is commonly used in full-stack apps?",
      answer:
        "Common databases include MongoDB, MySQL, and PostgreSQL. They store application data like users, tasks, products, and other information needed by the app.",
    },
    {
      question: "What skills are needed to become a full-stack developer?",
      answer:
        "A full-stack developer should know front-end technologies like HTML, CSS, JavaScript, and React, along with back-end tools like Node.js, Express, databases, and Git for version control.",
    }
  ];

  return (
    <div class="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 to-slate-700 p-4">

      <div className='w-full max-w-lg rounded p-3'>

        <h1 className="text-3xl font-bold text-white text-center mb-8 tracking-wide flex justify-center items-center gap-3">
          FAQ Section

          <span className='text-sky-500'>
            <FaLightbulb />
          </span>
        </h1>

         <div class="bg-slate-800 rounded-lg shadow-2xl overflow-hidden">
          {
            faqData.map((item, index) => (
              <div key={index}
                className='w-full'
              >
                <div class="item border-b border-slate-700">

                  <div onClick={() => setOpenindex(openindex === index ? null : index)}
                    class="tittle flex justify-between gap-3 items-center p-5 cursor-pointer group transition duration-300 hover:bg-slate-700">

                    <span class="text-blue-400 font-medium group-hover:text-blue-400  transition">
                      {item.question}
                    </span>

                    <span class="text-blue-400 cursor-pointer">
                      {openindex === index ? (<FaChevronUp />) : (<FaChevronDown />)}
                    </span>
                  </div>

                  <div class={`content ${openindex === index ? "max-h-40" : "max-h-0"} overflow-hidden transition-all text-justify ease-in-out bg-slate-700`}>
                    <p class=" text-slate-300 px-4 py-3">
                      {item.answer}
                    </p>
                  </div>

                </div>

              </div>
            ))
          }
        </div>

        <footer class="text-center text-gray-300 mt-5 text-xs font-bold">Made with ❤️ using React,Tailwindcss</footer>

      </div>

    </div>
  )
}
