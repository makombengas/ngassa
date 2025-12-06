'use client'

import { usePathname } from "@/i18n/navigation";
import Link from "next/link"
import { motion, useInView, useScroll, AnimatePresence } from "framer-motion"
import { useRef, useState } from "react";
import { useTranslations } from 'next-intl';

const ContactPage = () => {
  const contact = useTranslations('contact')
  const pathname = usePathname();
  const scrollRef = useRef();
  const { scrollYProcess } = useScroll({ container: scrollRef });
  const contactRef = useRef(null);
  const isContactRefInView = useInView(contactRef);
  
  const [isWhatsAppPopupOpen, setIsWhatsAppPopupOpen] = useState(false);

  // Récupérez l'email directement sans le "mailto:" dans vos traductions
  const email = contact('mail'); // devrait retourner "berlioz2001@yahoo.fr"
  
  // Numéro de téléphone pour WhatsApp (format international sans +)
  const phoneNumber = "+49017621847169";
  
  // Messages pour WhatsApp
  const defaultMessage = contact('WhatsAppMessage') || "Bonjour, je souhaite vous contacter concernant vos services.";
  const [whatsappMessage, setWhatsappMessage] = useState(defaultMessage);

  // URL WhatsApp
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const openWhatsAppPopup = () => {
    setIsWhatsAppPopupOpen(true);
  };

  const closeWhatsAppPopup = () => {
    setIsWhatsAppPopupOpen(false);
  };

  const sendWhatsAppMessage = () => {
    window.open(whatsappUrl, '_blank');
    closeWhatsAppPopup();
  };

  return (
    <div ref={scrollRef} id="contact" className="text-white flex justify-center md:h-screen items-center bg-gradient-to-t from-[#000000] to-[#1A1E29]">
      <div ref={contactRef} className="w-full p-4 py-8 h-full flex flex-col text-3xl gap-6 justify-center items-center">
        <motion.div 
          initial={{ y: -60, opacity: 0 }}
          animate={isContactRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: .25, ease: 'easeInOut' }}
          className="bg-white hidden rounded-md relative"
        >
          <Link href={`/${pathname.split('/')[1]}`} className='bg-white rounded-md relative z-10'>
            <div className={`relative transition-colors duration-300 ease-in-out w-8 h-8 md:w-12 md:h-12 rounded-md`} />
            <span className='absolute top-0 right-0 w-1.5 h-1.5 md:w-3 md:h-3 bg-[#E97132]'></span>
            <h1 className='text-2xl text-[#E97132] md:text-3xl font-extrabold absolute top-1/2 -translate-x-1/2 -translate-y-1/2 left-1/2'>
              N
            </h1>
          </Link>
        </motion.div>
        
        <motion.h1 
          initial={{ y: -60, opacity: 0 }}
          animate={isContactRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1, ease: 'easeInOut' }}
          className="mx-auto max-w-xl text-center text-4xl md:text-6xl xl:text-7xl font-extrabold"
        >
          {contact('title')}
        </motion.h1>
        
        {/* Bouton Email */}
        <motion.a
          initial={{ y: -60, opacity: 0 }}
          animate={isContactRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1.25, ease: 'easeInOut' }}
          href={`mailto:${email}`}
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-[#E97132] mt-5 rounded-md flex justify-center items-center py-3 px-4 mx-auto max-w-xl text-center text-xl md:text-2xl xl:text-3xl uppercase font-bold "
        >
          BERLIOZ2001@YAHOO.FR
        </motion.a>

        {/* Bouton WhatsApp */}
        <motion.button
          initial={{ y: -60, opacity: 0 }}
          animate={isContactRefInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 1.5, ease: 'easeInOut' }}
          onClick={openWhatsAppPopup}
          className="cursor-pointer bg-[#E97132] hover:bg-[#d15a1f] text-xs  md:text-xl mt-3 rounded-md flex justify-center items-center gap-3 py-3 px-6 mx-auto max-w-xl text-center font-bold text-white transition-colors duration-300"
        >
          <svg width="50" height="50" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893c0-3.176-1.24-6.165-3.495-8.411"/>
          </svg>
          {contact('WhatsAppButton') || "Contact WhatsApp"}
        </motion.button>
      </div>

      {/* Popup WhatsApp */}
      <AnimatePresence>
        {isWhatsAppPopupOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="  fixed inset-0 bg-black/50 backdrop-blur-sm  bg-opacity-50 flex items-center justify-center z-50 p-4"
            onClick={closeWhatsAppPopup}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-lg p-6 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs md:text-xl font-bold text-gray-800 flex items-center gap-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#25D366">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893c0-3.176-1.24-6.165-3.495-8.411"/>
                  </svg>
                  {contact('WhatsApp_title') || "Envoyer un message WhatsApp"}
                </h3>
                <button
                  onClick={closeWhatsAppPopup}
                  className=" cursor-pointer  text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {contact('yourMessage') || "Votre message"}
                </label>
                <textarea
                  value={whatsappMessage}
                  onChange={(e) => setWhatsappMessage(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:border-transparent text-gray-800"
                  rows="4"
                  placeholder="Tapez votre message ici..."
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={closeWhatsAppPopup}
                  className="cursor-pointer flex-1 px-4 py-2 border bg-black border-gray-300 text-white hover:text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                >
                  {contact('cancel') || "Annuler"}
                </button>
                <button
                  onClick={sendWhatsAppMessage}
                  className="cursor-pointer  flex-1 px-4 py-2 bg-[#25D366] text-white rounded-md hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
                  {contact('send') || "Envoyer"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default ContactPage;