function Contact() {
  return (

    <div className="maincontact">
    
    <div id="contact" className="contact">
      <h2>Contact Me</h2>

      <form>
        <div className="input-group">
          <input type="text" required />
          <label>Your Name</label>
        </div>

        <div className="input-group">
          <input type="email" required />
          <label>Your Email</label>
        </div>

        <div className="input-group">
          <textarea rows="4" required></textarea>
          <label>Your Message</label>
        </div>

        <button type="submit">Send Message</button>
      </form>

      <div className="social">
        <a href="#">🌐</a>
        <a href="#">💼</a>
        <a href="#">📧</a>
      </div>
    </div>
    </div>
  );
}

export default Contact;