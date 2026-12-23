import { createContext, useContext, useLayoutEffect, useState } from 'react'

const hindi = {
  "Portfolio": "पोर्टफोलियो",
  "Studio": "स्टूडियो",
  "Services": "सेवाएँ",
  "Contact": "संपर्क",
  "Menu": "मेन्यू",
  "Main": "मुख्य मेन्यू",
  "Site menu": "साइट मेन्यू",
  "Portfolio navigation": "पोर्टफोलियो मेन्यू",
  "Close": "बंद करें",
  "Aryan Studio home": "आर्यन स्टूडियो का मुख्य पृष्ठ",
  "Aryan Studio intro": "आर्यन स्टूडियो का परिचय",
  "Book a shoot": "बुकिंग",
  "Pukhrayan, India": "पुखरायां, भारत",
  "Sound": "आवाज़",
  "Sound on": "आवाज़ चालू",
  "Sound off": "आवाज़ बंद",
  "Enter fullscreen": "पूरी स्क्रीन में देखें",
  "Exit fullscreen": "पूरी स्क्रीन से बाहर आएँ",
  "Photography & films": "फ़ोटो और फ़िल्में",
  "View work": "हमारा काम देखें",
  "Pause": "रोकें",
  "Replay": "फिर चलाएँ",
  "Play intro": "परिचय देखें",
  "View portfolio": "पोर्टफोलियो देखें",
  "Scroll to explore": "आगे स्क्रॉल करें",
  "Weddings": "शादियाँ",
  "Skip to portfolio": "पोर्टफोलियो पर जाएँ",
  "Selected work": "चुनिंदा काम",
  "Play slideshow": "स्लाइड शो चलाएँ",
  "Filter photographs": "तस्वीरें छाँटें",
  "Photo viewer": "तस्वीरें देखें",
  "Previous photograph": "पिछली तस्वीर",
  "Next photograph": "अगली तस्वीर",
  "Open": "देखें",
  "Show selected work": "चुनिंदा तस्वीरें देखें",
  "All work": "सभी",
  "Pre-wedding": "प्री-वेडिंग",
  "Haldi": "हल्दी",
  "Portraits": "पोर्ट्रेट",
  "Pukhrayan, Uttar Pradesh": "पुखरायां, उत्तर प्रदेश",
  "The studio": "हमारा स्टूडियो",
  "For over a decade, we’ve photographed weddings and made films for families in Pukhrayan and across Kanpur Dehat.": "दस साल से ज़्यादा समय से हम पुखरायां और कानपुर देहात के परिवारों के लिए शादियों की तस्वीरें खींच रहे हैं और फ़िल्में बना रहे हैं।",
  "We make time for the family portrait and keep the camera rolling when everyone breaks into laughter. Both belong in your story.": "परिवार की तस्वीर लेने के बाद भी हमारा कैमरा चलता रहता है। अक्सर सबसे प्यारी मुस्कान तब आती है जब सब हँस पड़ते हैं।",
  "Meet us in Pukhrayan": "पुखरायां में हमसे मिलें",
  "Wedding photography": "शादी की फ़ोटोग्राफ़ी",
  "Wedding films": "शादी की फ़िल्में",
  "Pre-wedding shoots": "प्री-वेडिंग शूट",
  "Portraits & events": "पोर्ट्रेट और समारोह",
  "Drone & event display": "ड्रोन और एलसीडी",
  "Commercial shoots": "कमर्शियल शूट",
  "Mirrorless camera": "मिररलेस कैमरा",
  "Cinema camera": "सिनेमा कैमरा",
  "Prime lens": "प्राइम लेंस",
  "Flash": "फ़्लैश",
  "Camera drone": "कैमरा ड्रोन",
  "Studio light": "स्टूडियो लाइट",
  "Custom package": "अपना पैकेज बनवाएँ",
  "Enquire now": "जानकारी लें",
  "Choose a service": "सेवा चुनें",
  "Bookings & enquiries": "बुकिंग और पूछताछ",
  "Let’s talk": "बात करें",
  "Chat on WhatsApp": "WhatsApp पर बात करें",
  "Get directions": "रास्ता देखें",
  "Near Hanuman Mandir, Gandhi Nagar": "हनुमान मंदिर के पास, गांधी नगर",
  "Pukhrayan, Kanpur Dehat": "पुखरायां, कानपुर देहात",
  "Uttar Pradesh, India": "उत्तर प्रदेश, भारत",
  "Shoot enquiry": "शूट की जानकारी",
  "Name": "नाम",
  "Your full name": "आपका पूरा नाम",
  "Phone": "फ़ोन",
  "Email": "ईमेल",
  "Email address (optional)": "ईमेल पता (वैकल्पिक)",
  "Service": "सेवा",
  "Event date": "कार्यक्रम की तारीख",
  "Location": "स्थान",
  "City or venue": "शहर या कार्यक्रम स्थल",
  "Details": "विवरण",
  "Tell us about your plans": "अपने कार्यक्रम के बारे में बताएँ",
  "Continue to WhatsApp": "WhatsApp पर आगे बढ़ें",
  "You’ll review and send your enquiry in WhatsApp. Your date is confirmed by the studio.": "WhatsApp पर संदेश पढ़कर भेजें। स्टूडियो आपकी तारीख की पुष्टि करेगा।",
  "Back to top": "ऊपर जाएँ",
  "Please add your name.": "कृपया अपना नाम लिखें।",
  "Please check your phone number, including your area code.": "कृपया अपना फ़ोन नंबर जाँचें।",
  "Please choose today or a future date.": "कृपया आज की या आगे की तारीख चुनें।",
  "A bride and groom in a sunlit field": "धूप में खुले मैदान में दूल्हा और दुल्हन",
  "Couple lying together under the trees": "पेड़ों के नीचे साथ लेटा जोड़ा",
  "Circle of light": "रोशनी का घेरा",
  "A bride and groom framed by a ring of light in the woods": "जंगल में रोशनी के घेरे में दूल्हा और दुल्हन",
  "Jigyansh & Nikita": "जिज्ञांश और निकिता",
  "A couple in navy and pink standing in soft window light": "खिड़की की रोशनी में नीले और गुलाबी कपड़ों में जोड़ा",
  "Petal shower": "फूलों की बारिश",
  "The couple laughing on a stage covered in yellow petals": "पीली पंखुड़ियों से सजे मंच पर हँसता जोड़ा",
  "Under the trees": "पेड़ों की छाँव",
  "A couple resting head to head on a forest floor": "जंगल में सिर से सिर लगाकर लेटा जोड़ा",
  "A quiet moment": "सुकून का पल",
  "Jigyansh and Nikita looking at each other in the aisle": "गलियारे में एक-दूसरे को देखते जिज्ञांश और निकिता",
  "After sunset": "सूरज ढलने के बाद",
  "A newlywed couple beneath an orange and purple sky": "नारंगी और बैंगनी आसमान के नीचे नवविवाहित जोड़ा",
  "Side by side": "साथ-साथ",
  "A candid portrait in the aisle with the bride in profile": "गलियारे में मुस्कुराती दुल्हन और दूल्हा",
  "Marigold & rose": "गेंदा और गुलाब",
  "A couple dressed in yellow on grass scattered with rose petals": "गुलाब की पंखुड़ियों वाली घास पर पीले कपड़ों में जोड़ा",
  "On the dance floor": "नाचते कदम",
  "The couple dancing in sunglasses with henna on their hands": "हाथों पर मेहंदी और आँखों पर चश्मा लगाए नाचता जोड़ा",
  "Evening light": "शाम की रोशनी",
  "A portrait beneath the lights at the end of the aisle": "गलियारे के छोर पर रोशनी में जोड़ा",
  "In the aisle": "गलियारे में",
  "The pair posing between rows of wooden pews": "लकड़ी की बेंचों के बीच खड़ा जोड़ा",
  "All smiles": "खिलखिलाहट",
  "The groom in sunglasses celebrating on the haldi stage": "हल्दी के मंच पर धूप का चश्मा पहने दूल्हा",
  "Open fields": "खुले मैदान में",
  "A bride and groom embracing in an open field at sunset": "सूर्यास्त के समय मैदान में गले मिलता जोड़ा",
  "In full bloom": "फूलों के बीच",
  "Nikita and Jigyansh surrounded by pink and white flowers": "गुलाबी और सफेद फूलों के बीच निकिता और जिज्ञांश",
  "Colour in the air": "हवा में रंग",
  "A couple walking together through clouds of blue and pink smoke": "नीले और गुलाबी धुएँ के बीच चलता जोड़ा"
}

export const details = [
  'तैयारियों से लेकर आखिरी डांस तक, हम आपकी शादी की 12 घंटे तक कवरेज करते हैं। पारिवारिक तस्वीरों और रस्मों के सहज पलों को चुनकर आपको हाई-रिज़ॉल्यूशन गैलरी देते हैं।',
  'छोटी सिनेमैटिक हाइलाइट फ़िल्म, पूरे समारोह का एचडी वीडियो या दोनों चुनें। हमें बताएँ कि आप किन रस्मों, प्रस्तुतियों और भाषणों को पूरा देखना चाहते हैं।',
  'स्टूडियो में या बाहर, अपनी पसंद की जगह पर साथ में शूट करवाएँ। जगह और लुक चुनने से लेकर निमंत्रण और एल्बम के लिए तस्वीरें तैयार करने तक हम आपके साथ हैं।',
  'अकेले या परिवार के साथ पोर्ट्रेट बनवाएँ। सगाई, हल्दी, मेहंदी, रिसेप्शन और सांस्कृतिक कार्यक्रमों की फ़ोटोग्राफ़ी के लिए हम आपके आयोजन स्थल पर भी आते हैं।',
  'जहाँ अनुमति हो, वहाँ ड्रोन से अपने समारोह और आयोजन स्थल के हवाई दृश्य रिकॉर्ड करवाएँ। मेहमानों को रस्में दिखाने के लिए एलसीडी स्क्रीन भी उपलब्ध है।',
  'हम उत्पादों, टीम और कॉर्पोरेट कार्यक्रमों की फ़ोटोग्राफ़ी करते हैं। तस्वीरों का इस्तेमाल कहाँ होगा, यह जानकर हम लाइटिंग, फ़्रेम और शॉट तय करते हैं।',
]
const Language = createContext(null)
export const useLanguage = () => useContext(Language)

export function LanguageProvider({ children }) {
  const [hi, change] = useState(() => {
    try { return localStorage.getItem('aryan-language') === 'hi' } catch { return false }
  })
  useLayoutEffect(() => {
    document.documentElement.lang = hi ? 'hi' : 'en'
    document.title = hi ? 'आर्यन स्टूडियो — पुखरायां में शादी की फ़ोटोग्राफ़ी और फ़िल्में' : 'Aryan Studio — Wedding Photography & Films in Pukhrayan'
    try { localStorage.setItem('aryan-language', document.documentElement.lang) } catch { /* Private browsing */ }
  }, [hi])
  const t = key => hi ? (hindi[key] ?? key) : key
  return <Language.Provider value={{hi,t,change}}>{children}</Language.Provider>
}

export function LanguageButton() {
  const {hi,change} = useLanguage()
  return <button className="language" lang={hi?'en':'hi'} onClick={()=>change(!hi)}>
    {hi?'English':'हिन्दी'}
  </button>
}