import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import { FiGlobe } from "react-icons/fi";
import { Monogram } from "@components/Logo";
import SEO from "@components/SEO/SEO";
import siteStyles from "@components/Layout/Site.module.scss";
import styles from "@components/Links/Links.module.scss";
import { consultationWhatsAppUrl } from "@utils/consultationContact";
import { SITE } from "@utils/site";

const portrait = "/images/home/lo-8185-hd.jpg";
const cities = ["Campinas", "São Paulo"];

export default function Links() {
    return (
        <>
            <SEO
                title={`Links | ${SITE.name}`}
                description="Conheça o site da Dra. Lorraine Souza e fale pelo WhatsApp sobre consultas online e procedimentos em Campinas e São Paulo."
                image={portrait}
                imageAlt={SITE.name}
                url="/links"
            />
            <main className={`${siteStyles.site} ${styles.page}`}>
                <div className={styles.profile}>
                    <div className={styles.portrait}>
                        <Image
                            src={portrait}
                            alt=""
                            fill
                            priority
                            sizes="(min-width: 1080px) 446px, (min-width: 760px) 42vw, (min-width: 540px) 480px, 100vw"
                        />
                    </div>

                    <div className={styles.content}>
                        <header className={styles.intro}>
                            <div className={styles.brand}>
                                <Monogram decorative className="h-7 w-auto" />
                                <span>Dermatologia</span>
                            </div>
                            <h1>
                                Dra. Lorraine <em>Souza</em>
                            </h1>
                            <p>CRM-SP 218676</p>
                        </header>

                        <nav
                            className={styles.links}
                            aria-label="Links da Dra. Lorraine"
                        >
                            <a
                                className={`${styles.link} ${styles.primary}`}
                                href={consultationWhatsAppUrl(
                                    "Olá, Dra. Lorraine! Gostaria de agendar uma consulta online. Você pode me informar como funciona?"
                                )}
                            >
                                <span>
                                    <span className={styles.label}>
                                        Consulta online
                                    </span>
                                    <span className={styles.detail}>
                                        Agende pelo WhatsApp
                                    </span>
                                </span>
                                <FaWhatsapp
                                    aria-hidden="true"
                                    className={styles.icon}
                                />
                            </a>

                            <section aria-labelledby="links-procedimentos">
                                <h2 id="links-procedimentos">
                                    Procedimentos presenciais
                                </h2>
                                <ul className={styles.cities}>
                                    {cities.map((city) => (
                                        <li key={city}>
                                            <a
                                                className={styles.link}
                                                href={consultationWhatsAppUrl(
                                                    `Olá, Dra. Lorraine! Gostaria de marcar uma avaliação para um procedimento em ${city}. Você pode me informar os horários disponíveis?`
                                                )}
                                                aria-label={`Procedimentos em ${city} pelo WhatsApp`}
                                            >
                                                <span className={styles.label}>
                                                    {city}
                                                </span>
                                                <FaWhatsapp
                                                    aria-hidden="true"
                                                    className={styles.icon}
                                                />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <Link
                                href="/"
                                className={`${styles.link} ${styles.website}`}
                            >
                                <span className={styles.label}>
                                    Conheça meu site
                                </span>
                                <FiGlobe
                                    aria-hidden="true"
                                    className={styles.icon}
                                />
                            </Link>
                        </nav>
                    </div>
                </div>
            </main>
        </>
    );
}
