import './about.styles.scss'

import aboutUsImage from '../../../../assets/images/wall_logo.jpg'

function AboutSection() {
	return (
		<section id='about-section'>
			<div id='about-container' className='container'>
				<div id='about-section-image'>
					<img src={aboutUsImage} alt='About Us' />
				</div>

				<div id='about-section-text'>
					<h1>
						Welcome to <span>Harmony Health</span>
						<span>Wellness Center</span>
					</h1>
					<p>
						At Harmony Health Wellness Center, we believe that feeling your best starts with personalized care that supports your
						overall health, wellness, and confidence.
					</p>
					<p>
						Founded by a board-certified Family Nurse Practitioner, Harmony brings together family medicine and medical aesthetics
						in one welcoming environment. We are dedicated to providing compassionate, evidence-based medical care and personalized
						aesthetic treatments tailored to your individual needs and goals.
					</p>
					<p>
						From preventive healthcare and family medicine to advanced aesthetic treatments, including Botox, laser treatments,
						microneedling, and skin rejuvenation, our approach is centered on safety, education, and natural-looking results.
					</p>
					<p>
						We believe every patient deserves to feel heard, informed, and comfortable with their healthcare decisions. We take the
						time to understand your concerns, explain your options, and create a treatment plan that feels right for you.
					</p>
					<p>
						Whether you are focusing on your health, refreshing your appearance, or simply investing in yourself, we are here to
						support you every step of the way.
					</p>
				</div>
			</div>
		</section>
	)
}

export default AboutSection
