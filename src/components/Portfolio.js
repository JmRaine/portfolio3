import '../css/Portfolio.css';

function Portfolio(){
    return <div className='Portfolio'>
        <nav className='navbar'>
            <h2 className='logo'>My Portfolio</h2>

            <ul className='nav-links'>
                <li><a href='#home'>Home</a></li>
                <li><a href='#about'>About</a></li>
                <li><a href='#projects'>projects</a></li>
                <li><a href='#contacts'>Contacts</a></li>
            </ul>
        </nav>

        <section id='home' className='hero'>
            <h1> Hello I am Justiza Justin Raine M.</h1>
            <p>Backend Developer of EdgeRunners</p>
        </section>

        <section id='about' className='hero'>
            <h1> About Me </h1>
            <p>I aspire to be a consistent and reliable teamate that will always complete task properly and on time so that we finish work early or we can revise
                our work if there are things we needed to fix or fine tune before the deadline.
            </p>
            <p> also i like to play games, read manhwas, and watch movies and animes</p>
        </section>

        <section id= 'projects' className='hero'>
            <h1> My Works </h1>

            <div className='projects'>
                <div className='card'>
                    <h3> This portfolio website </h3>
                    <p> This contains things about me and my projects</p>
                </div>
                <div className='card'>
                    <h3> Capstone Project </h3>
                    <p> Our capstone project is all about Disaster Information and Management System for Jaen Nueva Ecija</p>
                </div>

            </div>
        </section>

        <section id='contacts' className='hero'>
            <h1>Contacts</h1>

            <p>Email: justinrainejustiza@gmail.com</p>
            <p>Number: 09602720767</p>
        </section>


    </div>
}
export default Portfolio