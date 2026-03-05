
import React from 'react';

// --- 1. NEW CUSTOM NAVBAR (Logo in Center) ---
const Navbar = () => {
  const linkStyle = {
    fontSize: '14px',
    fontWeight: '700',
    color: '#5F6368',
    textDecoration: 'none',
    marginLeft: '40px',
    display: 'inline-block'
  };

  return (
    <nav style={{
      width: '100%',
      backgroundColor: 'white',
      borderBottom: '1px solid #f0f0f0',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      height: '80px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: '1440px',
        margin: '0 auto',
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 40px'
      }}>


        <div style={{ flex: 1, display: 'flex' }}>
          <a href="#" style={{ ...linkStyle, marginLeft: 0 }}>Features</a>
          <a href="#" style={linkStyle}>Pricing</a>
          <a href="#" style={linkStyle}>Testimonials</a>
          <a href="#" style={linkStyle}>Resources</a>
        </div>


        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '24px',
            height: '24px',
            border: '4px solid #00BCD4',
            borderRadius: '50%'
          }}></div>
          <span style={{ fontSize: '24px', fontWeight: '900', color: '#1a1a1a', letterSpacing: '-1px' }}>circle</span>
        </div>


        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <a href="#" style={linkStyle}>Company</a>
          <a href="#" style={{ ...linkStyle, marginRight: '30px' }}>Contact</a>

          <button style={{
            border: '2px solid #00BCD4',
            color: '#00BCD4',
            padding: '8px 25px',
            borderRadius: '6px',
            fontWeight: '700',
            backgroundColor: 'transparent',
            cursor: 'pointer'
          }}>
            Login
          </button>
        </div>

      </div>
    </nav>
  );
};

// --- 2. HERO SECTION ---
const Hero = () => (
  <section className="bg-[#F8FDFF] pt-24 pb-24 text-center">
    <div className="max-w-4xl mx-auto px-4">
      <h1 className="text-[40px] md:text-[56px] font-black text-[#1a1a1a] mb-6 leading-tight">
        A powerful online engagement tool that’s intuitive and simple to use.
      </h1>
      <p className="text-[#8e8e8e] text-[18px] mb-10 max-w-2xl mx-auto">
        With stellar one-click reports and unmatched support, see how Circle will make a difference in your business.
      </p>

      <button style={{
        backgroundColor: '#00BCD4',
        color: 'white',
        border: 'none',
        padding: '15px 35px',
        fontWeight: 'bold',
        borderRadius: '4px',
        cursor: 'pointer'
      }}>
        Get started free
      </button>
      <br />
      <div className="flex justify-center">
        <img src="/mark.png" alt="Dashboard" className="w-full max-w-5xl h-auto" />
      </div>
    </div>
  </section>
);


// --- 3. LOGOS SECTION (Fixed Size & Original Colors) ---
const Logos = () => (
  <section className="py-16 bg-white border-b border-gray-100 text-center">
    <div className="max-w-6xl mx-auto px-6">
      <p className="text-[#00BCD4] text-[11px] font-bold uppercase tracking-[0.2em] mb-4">
        Our Customers
      </p>
      <h2 className="text-[24px] md:text-[30px] font-bold mb-12 text-[#1a1a1a]">
        Trusted by 100,000+ customers in 90+ countries
      </h2>

      {/* Logos Container - Small size with Full Colors */}
      <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10">
        <img src="/logo1.png" alt="Logo" style={{ height: '30px', width: 'auto', objectFit: 'contain' }} />
        <img src="/logo2.png" alt="Logo" style={{ height: '24px', width: 'auto', objectFit: 'contain' }} />
        <img src="/logo3.png" alt="Logo" style={{ height: '30px', width: 'auto', objectFit: 'contain' }} />
        <img src="/logo4.png" alt="Logo" style={{ height: '28px', width: 'auto', objectFit: 'contain' }} />
        <img src="/logo5.png" alt="Logo" style={{ height: '28px', width: 'auto', objectFit: 'contain' }} />
        <img src="/logo6.png" alt="Logo" style={{ height: '38px', width: 'auto', objectFit: 'contain' }} />
      </div>

      {/* Trust Badges */}
      <div className="flex flex-wrap justify-center gap-8 mt-12 text-[12px] text-gray-400 font-semibold">
        <span className="flex items-center gap-1"><span className="text-[#00BCD4]">✓</span> 18281 signed up last month</span>
        <span className="flex items-center gap-1"><span className="text-[#00BCD4]">✓</span> GDPR- & CCPA-ready</span>
        <span className="flex items-center gap-1"><span className="text-[#00BCD4]">✓</span> Leader @ G2 Summer</span>
      </div>
    </div>
  </section>
);

// --- 4. OUR PROMISE (Bilkul Simple Layout) ---
const Promise = () => (
  <section style={{ padding: '80px 0', backgroundColor: 'white' }}>
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px'
    }}>


      <div style={{ width: '45%', textAlign: 'left' }}>
        <span style={{
          backgroundColor: '#E0F7FA',
          color: '#00BCD4',
          fontSize: '11px',
          fontWeight: 'bold',
          padding: '4px 12px',
          borderRadius: '4px',
          display: 'inline-block',
          marginBottom: '20px'
        }}>
          OUR PROMISE
        </span>
        <h2 style={{ fontSize: '42px', fontWeight: '900', margin: '0 0 20px 0', color: '#1a1a1a', lineHeight: '1.1' }}>
          Tool <span style={{ fontWeight: '800' }}>built for people.</span>
        </h2>
        <p style={{ color: '#5F6368', fontSize: '18px', lineHeight: '1.6', marginBottom: '30px' }}>
          Whether you want to edit your Google Docs, resolve Jira issues, or collaborate over Zoom.
          Circle has 100+ integrations with tools you already use and love.
        </p>
        <button style={{
          backgroundColor: '#00BCD4',
          color: 'white',
          border: 'none',
          padding: '15px 35px',
          fontWeight: 'bold',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Get started free
        </button>
      </div>

      {/* RIGHT SIDE: IMAGE */}
      <div style={{ width: '50%' }}>
        <img
          src="/buit.png"
          alt="Team"
          style={{
            width: '90%',
            borderRadius: '40px',
            display: 'block',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
          }}
        />
      </div>

    </div>
  </section>
);
// --- 5. AWARDS SECTION (Fixed Flex Layout) ---
const Awards = () => {
  const awardItems = [
    { bg: '#FFF8F6', text: 'Market leader across 18 categories', img: '/go.png' },
    { bg: '#FEF6FF', text: 'Most loved SaaS tool in 2021', img: '/go2.png' },
    { bg: '#F0FDFF', text: 'Category leader in 2022', img: '/go3.png' },
    { bg: '#F5F5FF', text: 'Most recommended tool in 2021', img: '/go4.png' },
    { bg: '#FFFBEB', text: 'Champion in survey tool 2022', img: '/go5.png' },
    { bg: '#FFF4ED', text: 'Top performer spring 2021', img: '/go6.png' }
  ];

  return (
    <section style={{ padding: '80px 0', backgroundColor: 'white', textAlign: 'center' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>

        <span style={{ color: '#00BCD4', fontSize: '11px', fontWeight: 'bold', letterSpacing: '2px' }}>AWARDS</span>
        <h2 style={{ fontSize: '36px', fontWeight: '900', margin: '20px 0 60px', color: '#1a1a1a' }}>
          An award winning platform, loved by customers.
        </h2>


        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '20px',
          justifyContent: 'center'
        }}>
          {awardItems.map((item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: item.bg,
                width: 'calc(33.33% - 20px)',
                minWidth: '300px',
                padding: '40px 20px',
                borderRadius: '12px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '280px'
              }}
            >
              <div style={{ height: '100px', marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
                <img src={item.img} alt="award logo" style={{ maxHeight: '100%', maxWidth: '140px' }} />
              </div>
              <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#1a1a1a', maxWidth: '200px', lineHeight: '1.4' }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 5 section
const Proomise = () => (
  <section style={{ padding: '80px 0', backgroundColor: 'white' }}>
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px'
    }}>

      <div style={{ width: '45%', textAlign: 'left' }}>
        <span style={{
          backgroundColor: '#E0F7FA',
          color: '#00BCD4',
          fontSize: '11px',
          fontWeight: 'bold',
          padding: '4px 12px',

          display: 'inline-block',
          marginBottom: '20px'
        }}>
          OUR PROMISE
        </span>
        <h2 style={{ fontSize: '42px', fontWeight: '900', margin: '0 0 20px 0', color: '#1a1a1a', lineHeight: '1.1' }}>
          Create  <br /><span style={{ fontWeight: '800' }}>Advanced  research software.</span>
        </h2>
        <p style={{ color: '#5F6368', fontSize: '18px', lineHeight: '1.6', marginBottom: '30px' }}>
          Ask the right questions and get the answers you need with the most secure and collaborative survey platform on the market featuring powerful logic, sophisticated analytics, and built-in automation and integration.
        </p>
        <button style={{
          backgroundColor: '#00BCD4',
          color: 'white',
          border: 'none',
          padding: '15px 35px',
          fontWeight: 'bold',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Get started free
        </button>
      </div>


      <div style={{ width: '50%' }}>
        <img
          src="/yes.png"
          alt="Team"
          style={{
            width: '90%',

            display: 'block',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
          }}
        />
      </div>

    </div>
  </section>
);
// --- 5 section
const Prooomise = () => (
  <section style={{ padding: '80px 0', backgroundColor: 'white' }}>
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 20px'
    }}>

      <div style={{ width: '45%', textAlign: 'left' }}>
        <span style={{
          backgroundColor: '#E0F7FA',
          color: '#00BCD4',
          fontSize: '11px',
          fontWeight: 'bold',
          padding: '4px 12px',

          display: 'inline-block',
          marginBottom: '20px'
        }}>

        </span>
        <h2 style={{ fontSize: '42px', fontWeight: '900', margin: '0 0 20px 0', color: '#1a1a1a', lineHeight: '1.1' }}>
          Looking for a solution
          for your business?<span style={{ fontWeight: '800' }}></span>
        </h2>
        <p style={{ color: '#5F6368', fontSize: '18px', lineHeight: '1.6', marginBottom: '30px' }}>
          Check out Sogolytics enterprise feedback and experience management platform.
        </p>
        <button style={{
          backgroundColor: '#00BCD4',
          color: 'white',
          border: 'none',
          padding: '15px 35px',
          fontWeight: 'bold',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Get started free
        </button>
      </div>


      <div style={{ width: '50%' }}>
        <img
          src="/boo.png"
          alt="Team"
          style={{
            width: '90%',

            display: 'block',
            boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
          }}
        />
      </div>

    </div>
  </section>
);

// --- 6. FOOTER SECTION (Final Fixed Side-by-Side) ---
const Footer = () => (
  <footer className="bg-[#1b1b1b] text-[#4444] pt-20 pb-10">
    <div className="max-w-[1200px] mx-auto px-6">

      <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-20">

        <div className="w-full md:w-[30%]">
          <div className="relative inline-block">
            <img
              src="/map.png"
              alt="USA Map"
              className="w-56 h-auto object-contain"
            />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <p className="text-[10px] font-bold text-white text-center leading-tight">
                Made with lots of ❤️ <br /> in San Francisco
              </p>
            </div>
          </div>
        </div>
 
        <div className="w-full md:w-[65%] flex flex-row justify-between">

          <div className="flex-1">
            <h4 className="text-[16px] font-bold mb-6 text-[#ffff]">Products</h4>
            <ul className="text-gray-400 space-y-3 text-[14px] list-none p-0">
              <li className="hover:text-white cursor-pointer">Delta</li>
              <li className="hover:text-white cursor-pointer">Sigma</li>
              <li className="hover:text-white cursor-pointer">Zeta</li>
              <li className="hover:text-white cursor-pointer">Alpha</li>
              <li className="hover:text-white cursor-pointer">Acumen</li>
            </ul>
          </div>


          <div className="flex-1">
            <h4 className="text-[16px] font-bold mb-6 text-[#ffff]">Resources</h4>
            <ul className="text-gray-400 space-y-3 text-[14px] list-none p-0">
              <li className="hover:text-white cursor-pointer">Help</li>
              <li className="hover:text-white cursor-pointer">Training Videos</li>
              <li className="hover:text-white cursor-pointer">Webinars</li>
              <li className="hover:text-white cursor-pointer">Request a Demo</li>
              <li className="hover:text-white cursor-pointer">Create Surveys</li>
              <li className="hover:text-white cursor-pointer">Quiz Maker</li>
            </ul>
          </div>

       
          <div className="flex-1">
            <h4 className="text-[16px] font-bold mb-6 text-[#ffff]">Company</h4>
            <ul className="text-gray-400 space-y-3 text-[14px] list-none p-0">
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">Careers</li>
              <li className="hover:text-white cursor-pointer">Team</li>
              <li className="hover:text-white cursor-pointer">Contact Us</li>
            </ul>
          </div>

        </div>
      </div>

      <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-500 text-[12px]">
        
        </p>

        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center cursor-pointer">
            <span className="text-black font-bold text-[10px]"></span>
          </div>
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center cursor-pointer text-sm">
            
          </div>
        </div>

     
        <div className="flex items-center gap-4 text-gray-500 text-[12px]">
          <span>Privacy Policy</span>
          <span className="text-gray-700">|</span>
          <span>Data & Security</span>
          <span className="text-gray-700">|</span>
          <span>Terms of Service</span>
        </div>
      </div>

    </div>
  </footer>
);



// --- MAIN APP COMPONENT ---
export default function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Logos />
      <Promise />
      <Awards />
      <Proomise />
      < Prooomise />
      <Footer />
    </div>
  );
}

