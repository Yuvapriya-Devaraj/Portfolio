function Contact() {
  return (
    <section id="contact" className="py-20 text-center">
  <h1 className="text-4xl font-heading font-bold text-[#530000] mb-6">
    Contact Me
  </h1>

  <p className="font-sans text-[#5c1818] mb-8">
    Feel free to reach out for collaborations or opportunities.
  </p>

  <div className="flex font-sans justify-center gap-6">
    <a
      href="mailto:yuvapriya1267@gmail.com"
      className="text-[#530000] hover:underline"
    >
      Email
    </a>

    <a
      href="https://github.com/Yuvapriya-Devaraj"
      target="_blank"
      className="text-[#530000] hover:underline"
    >
      GitHub
    </a>

    <a
      href="https://linkedin.com"
      target="_blank"
      className="text-[#530000] hover:underline"
    >
      LinkedIn
    </a>
  </div>
</section>
  );
}

export default Contact;