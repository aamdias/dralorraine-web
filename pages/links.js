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
const siteDomain = new URL(SITE.url).hostname;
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
                    <header className={styles.masthead}>
                        <div className={styles.brand}>
                            <Monogram decorative className="h-7 w-auto" />
                            <span>Dermatologia</span>
                        </div>
                        <span className={styles.registration}>
                            CRM-SP 218676
                        </span>
                    </header>

                    <div className={styles.layout}>
                        <div className={styles.portrait}>
                            <Image
                                src={portrait}
                                alt=""
                                fill
                                priority
                                sizes="(min-width: 1160px) 480px, (min-width: 840px) 43vw, (min-width: 540px) 496px, 100vw"
                            />
                        </div>

                        <div className={styles.content}>
                            <h1>
                                Dra. Lorraine <em>Souza</em>
                            </h1>

                            <nav
                                className={styles.links}
                                aria-label="Links da Dra. Lorraine"
                            >
                                <a
                                    className={styles.primary}
                                    href={consultationWhatsAppUrl(
                                        "Olá, Dra. Lorraine! Gostaria de agendar uma consulta online. Você pode me informar como funciona?"
                                    )}
                                >
                                    <span className={styles.primaryIcon}>
                                        <FaWhatsapp aria-hidden="true" />
                                    </span>
                                    <span>
                                        <span className={styles.label}>
                                            Consulta online
                                        </span>
                                        <span className={styles.detail}>
                                            Agende pelo WhatsApp
                                        </span>
                                    </span>
                                </a>

                                <section aria-labelledby="links-procedimentos">
                                    <h2 id="links-procedimentos">
                                        Procedimentos presenciais
                                    </h2>
                                    <ul className={styles.cities}>
                                        {cities.map((city) => (
                                            <li key={city}>
                                                <a
                                                    className={styles.city}
                                                    href={consultationWhatsAppUrl(
                                                        `Olá, Dra. Lorraine! Gostaria de marcar uma avaliação para um procedimento em ${city}. Você pode me informar os horários disponíveis?`
                                                    )}
                                                    aria-label={`Procedimentos em ${city} pelo WhatsApp`}
                                                >
                                                    <span
                                                        className={styles.label}
                                                    >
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

                                <Link href="/" className={styles.website}>
                                    <FiGlobe
                                        aria-hidden="true"
                                        className={styles.icon}
                                    />
                                    <span>
                                        <span className={styles.label}>
                                            Conheça meu site
                                        </span>
                                        <span className={styles.detail}>
                                            {siteDomain}
                                        </span>
                                    </span>
                                </Link>
                            </nav>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
