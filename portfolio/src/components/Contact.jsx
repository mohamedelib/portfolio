import { useEffect, useRef, useState } from 'react'
import './Contact.css'

// Publieke sleutel van web3forms.com, mag in de broncode staan
const web3formsAccessKey = 'd3412fb7-bc66-4aea-a359-406c8da4aab9'
const projectTypes = ['Website', 'Webshop', 'Webapp', 'Anders']

export default function Contact() {
	const [status, setStatus] = useState('idle')
	const thankYouRef = useRef(null)

	useEffect(() => {
		if (status === 'success') thankYouRef.current.focus()
	}, [status])

	// Progressive enhancement: zonder JavaScript post het formulier gewoon naar Web3Forms
	// en stuurt die de bezoeker terug naar #thank-you
	const handleSubmit = async (event) => {
		event.preventDefault()
		const form = event.currentTarget

		setStatus('sending')

		try {
			const response = await fetch(form.action, {
				method: 'POST',
				body: new FormData(form),
				headers: { Accept: 'application/json' },
			})
			const result = await response.json()

			if (!result.success) throw new Error(result.message)

			form.reset()
			setStatus('success')
		} catch {
			setStatus('error')
		}
	}

	return (
		<section className="contact">
			<h1>
				<span data-reveal="mask" data-reveal-load>
					<span>Neem</span>
				</span>{' '}
				<span
					data-reveal="mask"
					data-reveal-load
					style={{ '--delay': '0.12s' }}
				>
					<span>contact op</span>
				</span>
			</h1>
			<a
				href="#contact-form"
				data-reveal="up"
				data-reveal-load
				style={{ '--delay': '0.6s' }}
			>
				Naar het formulier <span>↓</span>
			</a>

			<div>
				<div data-reveal="up">
					<p>
						Klaar voor een snelle, toegankelijke website? Vertel me wat je nodig
						hebt, dan denk ik met je mee.
					</p>

					<dl>
						<dt>E-mail</dt>
						<dd>
							<a href="mailto:mohamedelibrahymy374@gmail.com">
								mohamedelibrahymy374@gmail.com
							</a>
						</dd>
					</dl>

					<ul>
						<li>
							<a
								href="https://github.com/mohamedelib"
								target="_blank"
								rel="noopener noreferrer"
							>
								GitHub ↗
							</a>
						</li>
					</ul>
				</div>

				<form
					id="contact-form"
					data-reveal="up"
					style={{ '--delay': '0.15s' }}
					method="post"
					action="https://api.web3forms.com/submit"
					onSubmit={handleSubmit}
					hidden={status === 'success'}
				>
					<input type="hidden" name="access_key" value={web3formsAccessKey} />
					<input
						type="hidden"
						name="subject"
						value="Nieuw bericht via ibrahymy.nl"
					/>
					<input type="hidden" name="from_name" value="ibrahymy.nl" />
					<input
						type="hidden"
						name="redirect"
						value="https://ibrahymy.nl/contact#thank-you"
					/>
					{/* Honeypot tegen spambots */}
					<input type="checkbox" name="botcheck" hidden />

					<div>
						<label htmlFor="name">Naam</label>
						<input
							type="text"
							id="name"
							name="name"
							required
							autoComplete="name"
						/>
					</div>

					<div>
						<label htmlFor="email">E-mail</label>
						<input
							type="email"
							id="email"
							name="email"
							required
							autoComplete="email"
						/>
						<span>Vul een geldig e-mailadres in.</span>
					</div>

					<div>
						<label htmlFor="message">Bericht</label>
						<textarea id="message" name="message" required rows="5" />
					</div>

					<fieldset>
						<legend>Soort project</legend>
						{projectTypes.map((type, index) => (
							<label key={type}>
								<input
									type="radio"
									name="project-type"
									value={type.toLowerCase()}
									defaultChecked={index === 0}
								/>
								{type}
							</label>
						))}
					</fieldset>

					{status === 'error' && (
						<p role="alert">
							Er ging iets mis bij het versturen. Probeer het opnieuw of mail me
							direct.
						</p>
					)}

					<button type="submit" disabled={status === 'sending'}>
						{status === 'sending' ? 'Versturen' : 'Verstuur bericht →'}
					</button>
				</form>

				<section
					id="thank-you"
					tabIndex={-1}
					ref={thankYouRef}
					hidden={status !== 'success'}
				>
					<h2>Bedankt!</h2>
					<p>Je bericht is verstuurd. Je hoort zo snel mogelijk van mij.</p>
					<a href="#contact-form" onClick={() => setStatus('idle')}>
						Nog een bericht sturen
					</a>
				</section>
			</div>
		</section>
	)
}
