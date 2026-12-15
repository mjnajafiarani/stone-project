# Account icon in the header — frontend preview

- Desktop and mobile show **one account icon**, linking directly to `/account`.
- Inside `/account`, visitors select **Profile** or **My projects** using the existing tabs. The profile tab is the default.
- The previous account dropdown and the duplicated account links in the hamburger menu are removed.
- The expert request link and the other navigation items are unchanged.
- **No real authentication is active**. The account page remains a preview with guest, complete-profile, and incomplete-profile scenarios. For the backend stage, the same icon will open the account/profile page; unauthenticated visitors should see login/register there, and authenticated visitors should see their private profile.
- This patch touches only `src/components/Header.jsx` and adds this document. It does not update `AccountPage.jsx`.
