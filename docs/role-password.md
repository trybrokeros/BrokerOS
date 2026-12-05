I want to talk about the one feature. As you can see whenever we can send a DM, we can send a reply to the message in their DM. As you can see we can use buttons. When we send them a button in a message, the buttons also go in the message. It is a reply button and a link button. You already know that. If you go to the codebase you get the idea.

Now I have one question: can we make those messages more beautiful? What I mean, I will tell you: can we change the text font? For example if I send a message to a lead, whether it is a sent DM or a reply DM, is it possible that when it sees a message, I can change the font style?

1\. I want to talk about this.

2\. The message I said, if I send one message, goes in a black form. I send something like XYZ and get a reply from a bot. There is text written and buttons there. Can I change the UI stuff? By UI I mean the color of the buttons. Can I change the color of the message? By message I mean the text color and the message box. Can I change the box color?

3\. Interactivity: if someone clicks on the button, can we have some animation come up, like stars or something? When someone clicks on the button, can the button be animated a little or can some interactivity come up?

Would you be able to help me talk about this feature? I have talked about three things: the first one, if I'm not wrong, the second one, and the third one. All three things, can you help me out? Can you help me out so I know that I want to talk about this feature?

You can check out the codebase. You can check out the code for the reply and the stuff, and how the thing is working. Things are already working. I want to talk about these features.


Listed directory instance

Viewed README.md:1-62

Searched for "quick\_replies"

Searched for "graph.facebook.com"

Viewed instagram-api.service.ts:1-150

Searched for "template\_type"

Searched for "sendMessage"

Viewed AutomationPreview.tsx:1-100

Viewed AutomationPreview.tsx:650-750

Viewed AutomationPreview.tsx:751-850



To give you a clear and direct answer: \*\*because messages are delivered inside Meta's native Instagram app, there are strict platform boundaries set by Meta's Graph API, but there are also clever workarounds used by top tools (like ManyChat) to achieve these effects.\*\*



When Instance sends a DM via the Meta Graph API (`/me/messages`), we send structured JSON (e.g., `button` templates or text payloads). Instagram’s native mobile app on iOS/Android controls how that data is rendered. 



Here is the exact breakdown for each of the three features:



\---



\### 1. Can we change the text font style? (e.g., Bold, Italic, Custom Fonts)



\* \*\*Direct CSS/Font-family (`@font-face`)\*\*: ❌ \*\*Not supported.\*\* Instagram displays messages using the user's system font (San Francisco on iOS, Roboto on Android). Instagram DMs also do not support Markdown syntax (typing `\*bold\*` will literally show the asterisks).

\* \*\*The Solution (Unicode Typography)\*\*:  \*\*Yes, this is 100% possible!\*\*

&#x20; You can use \*\*Mathematical Alphanumeric Unicode characters\*\*. These are special Unicode characters that Instagram renders in distinct styles natively:

&#x20; \* \*\*Bold\*\*: `𝗛𝗲𝗹𝗹𝗼! 𝗧𝗵𝗶𝘀 𝗶𝘀 𝗯𝗼𝗹𝗱 𝘁𝗲𝘅𝘁`

&#x20; \* \*\*Italic\*\*: `𝘛𝘩𝘪𝘴 𝘪𝘴 𝘪𝘵𝘢𝘭𝘪𝘤 𝘵𝘦𝘅𝘵`

&#x20; \* \*\*Bold Italic\*\*: `𝙏𝙝𝙞𝙨 𝙞𝙨 𝙗𝙤𝙡𝙙 𝙞𝙩𝙖𝙡𝙞𝙘`

&#x20; \* \*\*Monospace\*\*: `𝚃𝚑𝚒𝚜 𝚒𝚜 𝚌𝚘𝚍𝚎 / 𝚖𝚘𝚗𝚘`

&#x20; \* \*\*Script / Cursive\*\*: `𝒯𝒽𝒾𝓈 𝒾𝓈 𝓈𝒸𝓇𝒾𝓅𝓉 𝓉𝑒𝓍𝓉`

&#x20; \* \*\*Double-Struck / Serif\*\*: `𝕋𝕙𝕚𝕤 𝕚𝕤 𝕕𝕠𝕦𝕓𝕝𝕖 𝕤𝕥𝕣𝕦𝕔𝕜`



\* \*\*How we could implement this in Instance\*\*:

&#x20; We can add a mini formatting toolbar (or AI auto-styling) in the \*\*Automation Flow Builder\*\* and \*\*Sales Chat\*\* so you can highlight text and format headlines, key phrases, or discount codes before they are sent to Instagram.



\---



\### 2. Can we change the UI colors? (Button color, Text color, Message bubble background)



\* \*\*Direct Color Customization\*\*: ❌ \*\*Not supported by Meta Graph API.\*\*

&#x20; \* In the Meta Graph API (as seen in \[`instagram-api.service.ts`](file:///c:/Users/Sumama/Desktop/instance/apps/workers/src/services/instagram-api.service.ts#L113-L135)), buttons are defined strictly with:

&#x20;   ```json

&#x20;   { "type": "postback", "title": "Button Title", "payload": "..." }

&#x20;   ```

&#x20; \* Meta's Button Template does not accept any color properties (no `background\_color`, `text\_color`, or `border\_color`).

&#x20; \* Instagram determines the message bubble background and button colors based on the recipient's phone settings (Light/Dark mode) and the chat theme configured in Instagram.

\* \*\*Effective Workarounds to make messages visually striking\*\*:

&#x20; 1. \*\*Visual Buttons with Emojis \& Badges\*\*: You can style button titles with high-contrast emojis and symbols:

&#x20;    \* `\[ 💎 VIP Access ]`

&#x20;    \* `\[ 🔥 Claim 50% Off ]`

&#x20;    \* `\[ ⚡ Instant Download ]`

&#x20;    \* `\[ ➔ Continue ]`

&#x20; 2. \*\*Generic Card Templates with Branded Graphics\*\*: As configured in \[`instagram-api.service.ts`](file:///c:/Users/Sumama/Desktop/instance/apps/workers/src/services/instagram-api.service.ts#L82-L108), when you attach an image to buttons, Instagram displays a \*\*Generic Template Card\*\*. That top banner image can feature your custom brand colors, gradients, logos, and custom fonts.

&#x20; 3. \*\*Visual Dividers\*\*: Using Unicode lines like `━━━━━━━━━━━━` to create structured, clean sections inside the DM.



\---



\### 3. Interactivity \& Animations on Button Click (Stars, Confetti, Button Bounce)



\* \*\*Direct Animations inside Instagram DM\*\*: ❌ \*\*Not supported.\*\*

&#x20; \* Third-party tools cannot inject CSS animations, Lottie animations, or JavaScript into Instagram's native mobile chat interface. When a user taps a button, Instagram only shows its native touch-ripple effect.

\* \*\*How to create that interactive "Delight" factor\*\*:

&#x20; 1. \*\*Instant Celebratory Follow-up (Stickers / GIFs)\*\*:

&#x20;    \* When the lead taps a button, Instance's webhook receives the event immediately.

&#x20;    \* The automation can instantly respond with an animated celebration GIF (e.g., star explosion, confetti, or a fun reaction sticker) followed by the next message.

&#x20; 2. \*\*In-App Webview (Full UI Freedom)\*\*:

&#x20;    \* If the button is configured as a `web\_url` (link button), clicking it opens Instagram's seamless In-App Browser modal without leaving the app.

&#x20;    \* On that target page, you have \*\*100% control\*\*: full CSS animations, confetti bursts (`canvas-confetti`), sound effects, and custom brand styling.



\---



\### Summary Comparison



| Feature | In Instagram DM | Best Workaround |

| :--- | :--- | :--- |

| \*\*Custom Font\*\* | ❌ No direct CSS fonts |  \*\*Unicode conversion\*\* (Bold, Italic, Script, Monospace) |

| \*\*Bubble \& Button Colors\*\* | ❌ Meta controls colors |  \*\*Emoji accents\*\* + \*\*Generic Image Cards\*\* with branded graphics |

| \*\*Click Animations\*\* | ❌ No client-side script |  \*\*Immediate animated GIF/sticker reply\*\* or \*\*In-App Webview\*\* |



If you'd like, we can implement a \*\*Unicode Text Formatter\*\* in Instance (so you can format bold/italic messages in your automations) or look into adding richer \*\*Generic Card Templates\*\* for your flows.



As you told me, the first one you said was bold, italic, and a custom font. You said Unico typography so how can we do that? Let's talk about that one only. How can we do it actually? How can we add this feature to our... that?



Let's see: in a sales chat, you said, and if I want to send a DM or reply to a DM (whatever we have already discussed about that feature), where are we going to use it? How are we going to implement that? The solution you said was Unico type so how can we do that? This is what I wanted to talk about: how we can do that and stuff.



Shall we use any library? Are there any libraries providing us with this kind of thing so that we don't have to use that and we can directly use that one? Or is there any GitHub repository we can clone and maybe do it? They're going to help us do these things and stuff. I would love it if any libraries are going to provide these features, like I can do bold, italic, and stuff.



If I just want to update only one word, how are we going to do that? Completely change that. Sometimes if I send a message, I can normally add text and if I want to, I can just bold only one part or a few parts of the text, something like that, or maybe change that text and stuff. I want to know everything about how we can do that.



This is not a small feature. It is a small feature but there are a lot of things we have to think about. How can we do this stuff? Are we actually able to change a font, like a custom font? Shall we use anything that is going to change the text and stuff in a URI code way?



Let's talk about that feature. Let's do your engineering. Let's get to know it, get the idea, get information from the internet, from other places, from any repo, any library, and whatever. Let me know. Let's talk about this feature in the chat, only in the chat. 





As you told me, the first one you said was bold, italic, and a custom font. You said Unico typography so how can we do that? Let's talk about that one only. How can we do it actually? How can we add this feature to our... that?



Let's see: in a sales chat, you said, and if I want to send a DM or reply to a DM (whatever we have already discussed about that feature), where are we going to use it? How are we going to implement that? The solution you said was Unico type so how can we do that? This is what I wanted to talk about: how we can do that and stuff.



Shall we use any library? Are there any libraries providing us with this kind of thing so that we don't have to use that and we can directly use that one? Or is there any GitHub repository we can clone and maybe do it? They're going to help us do these things and stuff. I would love it if any libraries are going to provide these features, like I can do bold, italic, and stuff.



If I just want to update only one word, how are we going to do that? Completely change that. Sometimes if I send a message, I can normally add text and if I want to, I can just bold only one part or a few parts of the text, something like that, or maybe change that text and stuff. I want to know everything about how we can do that.



This is not a small feature. It is a small feature but there are a lot of things we have to think about. How can we do this stuff? Are we actually able to change a font, like a custom font? Shall we use anything that is going to change the text and stuff in a URI code way?



Let's talk about that feature. Let's do your engineering. Let's get to know it, get the idea, get information from the internet, from other places, from any repo, any library, and whatever. Let me know. Let's talk about this feature in the chat, only in the chat. 


Searched web: "npm unicode text styling bold italic convert package"



This is a great engineering feature to discuss. Even though it feels like a simple "styling" button on the surface, making it feel smooth, reliable, and bi-directional (being able to bold, un-bold, or change only one word) involves several key frontend and backend engineering considerations.



Here is the complete engineering breakdown of how we can build this into \*\*Instance\*\*.



\---



\### 1. How Unicode Typography Works Under the Hood



Standard Instagram DMs reject HTML (`<b>`, `<span>`) and ignore Markdown (`\*bold\*`). 



However, the international Unicode standard contains a designated block called \*\*Mathematical Alphanumeric Symbols\*\* (ranges `U+1D400` to `U+1D7FF`) and \*\*Letterlike Symbols\*\* (`U+2100` to `U+214F`).



Because these are \*\*pure Unicode characters\*\* (just like standard letters or emojis like `🔥`), any phone in the world—iPhone, Android, Instagram Web—renders them in stylized fonts automatically:



| Style Variant | What the user types | How it displays on Instagram |

| :--- | :--- | :--- |

| \*\*Bold (Sans)\*\* | `Sale starts now!` | `𝗦𝗮𝗹𝗲 𝘀𝘁𝗮𝗿𝘁𝘀 𝗻𝗼𝘄!` |

| \*\*Bold (Serif)\*\* | `Sale starts now!` | `𝐒𝐚𝐥𝐞 𝐬𝐭𝐚𝐫𝐭𝐬 𝐧𝐨𝐰!` |

| \*\*Italic\*\* | `Sale starts now!` | `𝘚𝘢𝘭𝘦 𝘴𝘵𝘢𝘳𝘵𝘴 𝘯𝘰𝘸!` |

| \*\*Bold Italic\*\* | `Sale starts now!` | `𝙎𝙖𝙡𝙚 𝙨𝙩𝙖𝙧𝙩𝙨 𝙣𝙤𝙬!` |

| \*\*Monospace (Code)\*\* | `COUPON50` | `𝙲𝙾𝚄𝙿𝙾𝙽𝟻𝟶` |

| \*\*Double-Struck / Serif\*\* | `VIP Access` | `𝕍𝕀ℙ 𝔸𝕔𝕔𝕖𝕤𝕤` |

| \*\*Script / Cursive\*\* | `Thank you` | `𝓣𝓱𝓪𝓷𝓴 𝔂𝓸𝓾` or `𝒯𝒽𝒶𝓃𝓀 𝓎𝑜𝓊` |

| \*\*Gothic / Fraktur\*\* | `Exclusive` | `𝕰𝖝𝖈𝖑𝖚𝖘𝖎𝖛𝖊` |



\---



\### 2. Can We Update Only One Word or One Selection?



\*\*Yes, absolutely.\*\* This is the core UX challenge: how does a creator bold only `"50% OFF"` inside the message `"Hey John! Don't miss 50% OFF today"`?



Here is the exact frontend flow using standard browser selection APIs:



```

\[ User selects text "50% OFF" in textarea ]

&#x20;                    │

&#x20;                    ▼

&#x20; Extract selection via `selectionStart` \& `selectionEnd`

&#x20;                    │

&#x20;                    ▼

&#x20; User clicks \[ B ] in the toolbar

&#x20;                    │

&#x20;                    ▼

&#x20; Check: Is selected text ALREADY bold?

&#x20;      ├── YES ──> Convert back to normal ASCII ("50% OFF")  \[Toggle OFF]

&#x20;      └── NO  ──> Convert to Unicode Bold ("𝟱𝟬% 𝗢𝗙𝗙")        \[Toggle ON]

&#x20;                    │

&#x20;                    ▼

&#x20; Splice back into string:

&#x20; newText = beforeSelection + transformedText + afterSelection

&#x20;                    │

&#x20;                    ▼

&#x20; Update React state \& restore cursor highlight range

```



\#### How it works in React:

```typescript

function applyFormatToSelection(

&#x20; textarea: HTMLTextAreaElement,

&#x20; style: 'bold' | 'italic' | 'monospace',

&#x20; currentText: string,

&#x20; setText: (val: string) => void

) {

&#x20; const start = textarea.selectionStart;

&#x20; const end = textarea.selectionEnd;



&#x20; // If no text is selected, we can bold the current word under cursor

&#x20; let targetStart = start;

&#x20; let targetEnd = end;

&#x20; if (start === end) {

&#x20;   // Expand to boundaries of the word under cursor

&#x20;   const wordBoundaries = getWordBoundaries(currentText, start);

&#x20;   targetStart = wordBoundaries.start;

&#x20;   targetEnd = wordBoundaries.end;

&#x20; }



&#x20; const selectedSubstring = currentText.substring(targetStart, targetEnd);

&#x20; 

&#x20; // Bi-directional toggle: if already styled, un-style it back to plain text

&#x20; const transformed = isStyled(selectedSubstring, style)

&#x20;   ? toPlainText(selectedSubstring)

&#x20;   : toUnicodeStyle(selectedSubstring, style);



&#x20; const newFullText = 

&#x20;   currentText.substring(0, targetStart) + 

&#x20;   transformed + 

&#x20;   currentText.substring(targetEnd);



&#x20; setText(newFullText);

}

```



\---



\### 3. Should We Use an npm Library or Build It Ourselves?



\#### Evaluating Existing npm Libraries:

There are a few libraries on npm like `fancy-text-generator`, `font-style`, and `unicode-to-plain-text`.

However, many third-party npm packages have drawbacks:

1\. They are often \*\*one-way only\*\* (they convert ASCII $\\to$ Unicode, but cannot un-bold or toggle back).

2\. They often miss \*\*numbers\*\* (`0-9`) or have bugs with special Unicode edge-case letters (for example, in Unicode, italic `h` is Planck's constant `U+210E`, and some letters live in `U+2100` rather than the `U+1D400` block).

3\. They add unnecessary dependency baggage.



\#### The Recommended Solution:

The industry gold-standard is the battle-tested open-source logic by David Konrad (\*\*\[`toUnicodeVariant`](https://github.com/davidkonrad/toUnicodeVariant)\*\*). 



We can create a clean, \*\*zero-dependency TypeScript utility\*\* inside our monorepo:

📁 `packages/utils/src/unicode-styler.ts`



This gives us:

\* \*\*Zero external dependencies\*\* (lightweight, runs in both Next.js browser \& Node workers).

\* \*\*Bi-directional\*\*: `styleText(text, 'bold')` and `unstyleText(styledText)`.

\* \*\*Safe pass-through\*\*: Punctuation (`!`, `?`, `,`), spaces, and emojis are preserved intact.



\---



\### 4. Where Will This Feature Live in Instance?



There are \*\*three key places\*\* in Instance where this will deliver high value:



1\. \*\*Automation Flow Builder (`NodeConfig.tsx`)\*\*:

&#x20;  \* When configuring a \*\*Send DM\*\* or \*\*Reply to Comment\*\* node.

&#x20;  \* Right above the message textarea, we add a sleek mini-toolbar:

&#x20;    `\[ B ] \[ I ] \[ Code ] \[ Font Styles ▾ ]`

&#x20;  \* Creators can highlight words, coupon codes, or deadlines and style them before saving.



2\. \*\*Sales Chat (`SalesChatInterface.tsx` / `SalesChatClient.tsx`)\*\*:

&#x20;  \* In the live agent chat box where reps chat with leads in real time.

&#x20;  \* Reps can highlight important details or pricing before hitting Send.



3\. \*\*AI Sales Agent Auto-Styling (Automatic Mode)\*\*:

&#x20;  \* When the AI Sales Agent generates responses, LLMs naturally output markdown like `\*\*50% off\*\*` or `\*limited time\*`.

&#x20;  \* In \[`message-worker.ts`](file:///c:/Users/Sumama/Desktop/instance/apps/workers/src/workers/message-worker.ts), we can add a lightweight interceptor that automatically converts standard markdown (`\*\*...\*\*` and `\*...\*`) into Unicode bold/italic before sending to Instagram! That way, even AI-generated replies look beautifully formatted on the lead's phone.



\---



\### 5. Critical Engineering Details \& Edge Cases



When implementing this, there are four key technical details we need to handle:



1\. \*\*Surrogate Pairs \& Character Length\*\*:

&#x20;  \* Standard ASCII characters (`a`, `b`, `1`) are 1 byte (1 UTF-16 code unit).

&#x20;  \* Unicode Mathematical symbols are in the Supplementary Multilingual Plane (`> 0xFFFF`). In JavaScript, `'𝗔'.length === 2` (surrogate pairs).

&#x20;  \* Meta's API has strict character limits (e.g., 640 chars for button text, 1000 for DMs). We must measure length using `Array.from(str).length` or `Intl.Segmenter` rather than `str.length` so our character counter matches Meta's.

2\. \*\*Database Search \& CRM Filtering\*\*:

&#x20;  \* If a customer replies to `"𝟱𝟬% 𝗗𝗜𝗦𝗖𝗢𝗨𝗡𝗧"`, or if you search your CRM inbox for `"50% DISCOUNT"`, PostgreSQL will not match Unicode math characters by default.

&#x20;  \* Solution: When saving messages or searching, we pass text through `text.normalize('NFKD')` or our `unstyleText()` utility so search indexing remains 100% accurate.

3\. \*\*Punctuation \& Emojis\*\*:

&#x20;  \* Math Unicode doesn't have a bold question mark `?` or bold dollar sign `$`. The transformer must gracefully bypass symbols that have no Unicode variant.

4\. \*\*Accessibility (Screen Readers)\*\*:

&#x20;  \* Screen readers can sometimes read Unicode math symbols literally (e.g. \*"Mathematical Bold Capital S"\*). Therefore, the UI should guide creators to use styling for \*\*emphasis, headlines, promo codes, and CTAs\*\*, rather than transforming entire paragraphs.



\---



\### Suggested Next Step



To make this real, we can:

1\. Write a standalone, type-safe `unicode-styler.ts` with forward and backward mapping (Bold, Italic, Monospace, Cursive, Double-Struck).

2\. Create a reusable `<FormattingToolbar textareaRef={ref} />` component.

3\. Plug it directly into the \*\*Automation Flow Builder\*\* and \*\*Sales Chat\*\*.



Does this architecture match how you want creators to experience the styling feature?




