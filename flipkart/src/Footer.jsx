import './Footer.css'


function Footer (){
    return(
        <footer>
               <div className="wraper">
                <div className="about">
                    <p>ABOUT</p>
                 
                        <li>Condact Us</li>
                        <li>About Us</li>
                        <li>Careers</li>
                        <li>Flipkart Stories</li>
                        <li>Press</li>
                        <li>Corparat Infermetion</li>

                    
                </div>
                <div className="group-combanys">
                    <p>GROUP COMBANYS</p>
                   
                        <li>Mynthra</li>
                        <li>ClearTrip</li>
                        <li>Shopsy</li>
                   

                </div>

                <div className="help">
                    <p>HELP</p>
                  
                        <li>Pyment</li>
                        <li>Shiping</li>
                        <li>Censalation&</li>
                        <li>Reton</li>
                        <li>Faq</li>
                 
                </div>

                <div className="Cobsumer-policy">
                    <p>CONSUMER POLICY</p>
                 
                        <li>Censalation</li>
                        <li>Reten</li>
                        <li>Team Of Use</li>
                        <li>Security</li>
                        <li>Privecy</li>
                        <li>site Map</li>
                        <li>Grevns Redresl</li>
                        <li>EPR Complians</li>
                        <li>FSSI Food Sefty</li>
                        <li>Connect App</li>
                   

                </div>

                <div className="email">
                    <p>EMAIL US:</p>
                     
                        <li>Flipkart Internet Privet Limited</li>
                        <li>Bulding Alyssa, Begonia&</li>
                        <li>Clov Embasy Tech Villeg</li>
                        <li>Outer Ring Road,Dhevarabeesarahalli Villeg</li>
                        <li>Bangaluru,560103</li>
                        <li>Karnadaka,india</li>

                     
                     <div className="social">
                           <p>Social</p>
                      
                        <div className="social-icon">
                           <span><img className='s-ic' src="data:image/png;base64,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" alt="" /></span>
                           <span><img className='s-ic' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy94nUqaQRG9aYTYteQTqR0MVQMXtuiLKFZw&s" alt="" /></span>
                           <span><img className='s-ic' src="data:image/png;base64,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" alt="" /></span>
                           <span><img className='s-ic' src="data:image/png;base64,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" alt="" /></span>
                        </div>

                     </div>
                </div>

                <div className='offes-addres'>
                    <p>Registred Office Addres</p>
                   
                        <li>Flipkart Internet Privet Limited</li>
                        <li>Bulding Alyssa, Begonia&</li>
                        <li>Clov Embasy Tech Villeg</li>
                        <li>Outer Ring Road,Dhevarabeesarahalli Villeg</li>
                        <li>Bangaluru,560103</li>
                        <li>Karnadaka,india</li>
                        <li>CIN:U51109KA2012PTC066107</li>
                        <li>Telephon:044-45614700/044-67415800</li>
                  
                </div>
                


             </div>
             <hr />
             <div className='botem-footer'>
              <p><span>🏪</span>BecomSeller</p>
              <p><span></span>Advertice</p>
              <p><span>🎁</span>Gift Card</p>
              <p><span>🎧</span>Help Senter</p>
              <p>2007-2026 Flipkart.Com</p>
             

             </div>



        </footer>
       
        
        
    )
}

export default Footer;