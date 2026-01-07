# Email Setup Instructions

Your contact form is now configured to send messages to **prashant866886@gmail.com**.

## Quick Setup (Free & Easy)

### Option 1: Web3Forms (Recommended - FREE)
1. Visit https://web3forms.com
2. Enter your email: **prashant866886@gmail.com**
3. Get your free Access Key
4. Replace `YOUR_WEB3FORMS_ACCESS_KEY` in `src/components/sections/Contact.jsx` (line 50)
5. Done! Your form will work instantly.

**Features:**
- ✅ 100% Free
- ✅ No backend required
- ✅ Spam protection
- ✅ Email notifications
- ✅ 250 submissions/month (free tier)

---

### Option 2: EmailJS (Alternative - FREE)
1. Sign up at https://emailjs.com
2. Create an email service
3. Get your Service ID, Template ID, and Public Key
4. Install: `npm install @emailjs/browser`
5. Update the form code

---

### Option 3: Formspree (Simple - FREE)
1. Go to https://formspree.io
2. Create a new form
3. Get your form endpoint
4. Update form action URL

---

### Option 4: Direct mailto: (No Setup - Works Now)
If you want the simplest solution (opens user's email client):

```jsx
const handleSubmit = (e) => {
  e.preventDefault();
  const mailtoLink = `mailto:prashant866886@gmail.com?subject=Portfolio Contact from ${formData.name}&body=${formData.message}%0D%0A%0D%0AFrom: ${formData.email}`;
  window.location.href = mailtoLink;
};
```

---

## Current Implementation

The form currently uses **Web3Forms API** which sends emails directly to your inbox.

**To activate:**
1. Get free access key from https://web3forms.com
2. Replace `YOUR_WEB3FORMS_ACCESS_KEY` in Contact.jsx
3. Form will send emails to: prashant866886@gmail.com

---

## Recommended: Web3Forms Setup (5 minutes)

```bash
# No installation needed - just get your access key!
```

1. Open https://web3forms.com
2. Enter: prashant866886@gmail.com
3. Verify your email
4. Copy the Access Key
5. Paste it in `src/components/sections/Contact.jsx` line 50

**Example:**
```javascript
access_key: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890'
```

That's it! 🎉
