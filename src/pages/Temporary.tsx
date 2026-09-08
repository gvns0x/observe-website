import styled from 'styled-components'

import Wrapper from '../components/Wrapper/Wrapper'

import HeroWatch from '../assets/herowatch.png'
import Logo from '../assets/logo.png'
import AppStoreQr from '../assets/app-store-qr.svg'

const APP_STORE_URL = 'https://apps.apple.com/il/app/observe-meditation/id6790110019'
const APP_STORE_LABEL = 'Download Observe on the App Store'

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

const HeroWatchImage = styled.img`
    --watch-width: 28vh;
    width: var(--watch-width);
    filter: drop-shadow(0 8px 24px rgba(60, 54, 44, 0.2));

    @media (max-width: 768px) {
        width: calc(var(--watch-width) * 0.8);
    }
`

const QrLink = styled.a`
    display: none;
    line-height: 0;

    @media (min-width: 769px) {
        display: inline-flex;
    }

    &:focus-visible {
        outline: 2px solid #3C362C;
        outline-offset: 4px;
    }
`

const AppStoreBadge = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 10px;
    box-sizing: border-box;
    min-height: 52px;
    padding: 8px 18px 8px 14px;
    border-radius: 10px;
    background: #3C362C;
    color: #F5F5F0;
    text-decoration: none;
    cursor: pointer;

    @media (min-width: 769px) {
        display: none;
    }

    &:active {
        background: #2a261e;
    }

    &:focus-visible {
        outline: 2px solid #3C362C;
        outline-offset: 4px;
    }
`

const BadgeCopy = styled.span`
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    line-height: 1.05;
`

const BadgeKicker = styled.span`
    font-size: 11px;
    letter-spacing: 0.01em;
`

const BadgeName = styled.span`
    font-size: 19px;
    font-weight: 600;
    letter-spacing: -0.03em;
`

function AppleLogo() {
    return (
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path
                fill="currentColor"
                d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
            />
        </svg>
    )
}

function Temporary() {

    return (
        <Wrapper parentStyle={{ justifyContent: "center"}} childStyle={{ alignItems: "center", justifyContent: "center", gap: "56px" }}>
            <FixedHeader>
                <img src={Logo} alt="Observe app logo, a marble circle" style={{ width: "40px" }} />
            </FixedHeader>
            <HeroWatchImage src={HeroWatch} alt="Observe app in an Apple Watch. Shows a breakdown of the 3 different meditation phases: breath, body, and gratitude." />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
                <HeroTitle>Vibration-guided meditation in three phases.</HeroTitle>
                <QrLink
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={APP_STORE_LABEL}
                >
                    <img src={AppStoreQr} alt="" width={96} height={96} />
                </QrLink>
                <AppStoreBadge
                    href={APP_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={APP_STORE_LABEL}
                >
                    <AppleLogo />
                    <BadgeCopy>
                        <BadgeKicker>Download on the</BadgeKicker>
                        <BadgeName>App Store</BadgeName>
                    </BadgeCopy>
                </AppStoreBadge>
            </div>


        </Wrapper>
    )
}

export default Temporary
