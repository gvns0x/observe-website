import styled from 'styled-components'

import Wrapper from '../components/Wrapper/Wrapper'

import HeroWatch from '../assets/herowatch.png'
import Logo from '../assets/logo.png'
import AppStoreQr from '../assets/app-store-qr.svg'

const APP_STORE_URL = 'https://apps.apple.com/il/app/observe-meditation/id6790110019'


const HeroTitle = styled.h1`
    line-height: 95%;
    background: linear-gradient(to bottom, #5B564A, #3C362C);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    margin:0;
    max-width: 640px;
`

const FixedHeader = styled.div`
    position:fixed;
    top:0;
    padding: 24px 0px;
`

const AppStoreLink = styled.a`
    display: inline-flex;
    line-height: 0;
`

function Temporary() {

    return (
        <Wrapper parentStyle={{ justifyContent: "center"}} childStyle={{ alignItems: "center", justifyContent: "center", gap: "56px" }}>
            <FixedHeader>
                <img src={Logo} alt="Observe app logo, a marble circle" style={{ width: "40px" }} />
            </FixedHeader>
            <img src={HeroWatch} style={{ width: "28vh", filter: "drop-shadow(0 8px 24px rgba(60, 54, 44, 0.2))"}} alt="Observe app in an Apple Watch. Shows a breakdown of the 3 different meditation phases: breath, body, and gratitude." />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
                <HeroTitle>Vibration-guided meditation in three phases.</HeroTitle>
                <AppStoreLink
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Download Observe on the App Store"
                >
                    <img src={AppStoreQr} alt="" width={96} height={96} />
                </AppStoreLink>
            </div>


        </Wrapper>
    )
}

export default Temporary