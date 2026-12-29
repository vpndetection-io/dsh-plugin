const en = (text) => ({ en: text });

/** What the plugin's page says about the VPNDetection account. Harness words the rest itself. */
export const COPY = {
    title: en('VPNDetection account'),
    connect: en('Connect VPNDetection'),
    activation: {
        title: en('Connect your VPNDetection account'),
        body: en('The VPNDetection plugin is on. Connect your account to use it in conversations. A free one needs no card.'),
    },
    detail: {
        disconnected: en('Connect your VPNDetection account to ask what an IP address hides behind.'),
        waitingBrowser: en('VPNDetection is open in your browser. Pick an API key and approve there, then come back here.'),
        authorizing: en('Finishing the sign-in with VPNDetection.'),
        connecting: en('Connecting to VPNDetection.'),
        connected: en('Ask what any IP address hides behind, in a conversation.'),
        rejected: en('VPNDetection no longer accepts this sign-in. Connect again.'),
        scope: en('This sign-in lacks a permission. Connect again and approve it in VPNDetection.'),
    },
    signOut: {
        title: en('Sign out of VPNDetection?'),
        body: en('This removes the sign-in from this computer. To end its access too, remove it under Connected applications at'
            + ' app.vpndetection.io/settings/account/sessions.'),
    },
    notice: {
        connected: en('VPNDetection is connected.'),
        signedOut: en('Signed out of VPNDetection.'),
    },
};
