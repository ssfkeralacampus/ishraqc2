# Design Guide - إشراق الإيمان Campus Dars

## Design Overview

The front-end has been redesigned to match the Islamic educational theme of the Campus Dars poster, featuring:

- **Arabic Typography**: Using Amiri and Tajawal fonts for authentic Arabic text rendering
- **Color Palette**: Green/yellow gradient inspired by Islamic aesthetics
- **Layout**: RTL (Right-to-Left) support for Arabic content
- **Branding**: Campus Dars and Zahra Team branding elements

## Color Palette

### Primary Colors
```css
Dark Green:    #2D4A2B
Forest Green:  #4A6741
Olive Green:   #6B7F35
Mid Green:     #7A8F3E
Light Olive:   #8B9A46
Yellow-Green:  #B8C756
Cream:         #FAFAF0
Off-White:     #F5F5EB
```

### Usage
- **Primary Background**: Green gradient (#8B9A46 → #4A6741 → #2D4A2B)
- **Container**: Cream/Off-white (#FAFAF0)
- **Accents**: Olive green (#6B7F35)
- **Text**: Dark green (#2D4A2B)
- **Borders**: Mid-green (#8B9A46)

## Typography

### Fonts Used
1. **Amiri** (Arabic Serif)
   - Used for: Logo, Arabic titles, decorative text
   - Weights: 400, 700
   - Purpose: Traditional Arabic calligraphy feel

2. **Tajawal** (Arabic Sans-Serif)
   - Used for: Body text, buttons, form labels
   - Weights: 400, 500, 700
   - Purpose: Modern readability

### Font Sizes
- Logo (إشراق الإيمان): 48px
- Arabic Title: 28px
- Lecture Info: 18px
- Time Display: 24px
- Body Text: 14-16px
- Button: 18px

## Layout Structure

### Container
- Max-width: 480px
- Padding: 40px 35px
- Border-radius: 30px
- Border: 3px solid #8B9A46
- Background: Cream gradient

### Sections

#### 1. Logo Section
```
إشراق الإيمان (48px, Amiri)
CAMPUS DARS (14px, uppercase)
Course 02 Badge (green pill)
خلاصة الفقه الإسلامي (28px)
```

#### 2. Info Box
- Green tinted background
- Border: 2px solid #8B9A46
- Contains:
  - Google Meet icon
  - Lecture details
  - Time highlight box

#### 3. Form Section
- RTL label
- Centered input (LTR for numbers)
- Full-width button
- Arabic text

#### 4. Footer
- ZAHRA TEAM branding
- Social handle: @campuszahratweet

## Decorative Elements

### Background Layers
1. **Top Wave**: Light olive gradient, angled
2. **Bottom Wave**: Dark green gradient, angled
3. **Islamic Symbol**: Subtle star/crescent watermark

### Shadows
- Container: `0 20px 80px rgba(0, 0, 0, 0.4)`
- Button: `0 6px 25px rgba(107, 127, 53, 0.4)`
- Meet Icon: `0 4px 15px rgba(0, 0, 0, 0.1)`

## Components

### Course Badge
```css
background: linear-gradient(135deg, #6B7F35 0%, #4A6741 100%);
padding: 8px 25px;
border-radius: 25px;
color: white;
```

### Meet Icon
```css
background: white;
width: 50px;
height: 50px;
border-radius: 50%;
display: flex (centered)
```

### Time Highlight Box
```css
background: white;
padding: 12px;
border-radius: 12px;
text-align: center;
```

### Input Field
```css
border: 2px solid #8B9A46;
border-radius: 15px;
padding: 16px;
font-size: 18px;
text-align: center;
```

### Primary Button
```css
background: linear-gradient(135deg, #6B7F35 0%, #4A6741 100%);
padding: 18px;
border-radius: 15px;
font-size: 18px;
box-shadow: 0 6px 25px rgba(107, 127, 53, 0.4);
```

Hover effect:
```css
transform: translateY(-3px);
box-shadow: 0 10px 35px rgba(107, 127, 53, 0.5);
```

## Messages

### Success Message
```css
background: linear-gradient(135deg, #f0fff4 0%, #c6f6d5 100%);
color: #22543d;
border: 2px solid #68d391;
```

### Error Message
```css
background: linear-gradient(135deg, #fff5f5 0%, #ffe5e5 100%);
color: #c53030;
border: 2px solid #fc8181;
```

## Arabic Localization

### Text Content
All user-facing text is in Arabic:
- Logo: إشراق الإيمان
- Title: خلاصة الفقه الإسلامي
- Label: أدخل رقم الهاتف
- Button: انضم إلى المحاضرة
- Time: 6:15 - 7:15 صباحاً
- Messages: مرحباً, تم تسجيل الحضور, etc.

### RTL Support
```html
<html lang="en" dir="rtl">
```

Form labels and info boxes use RTL direction while the phone input remains LTR for number entry.

## Responsive Design

### Breakpoint: 480px

```css
@media (max-width: 480px) {
  .container {
    padding: 30px 25px;
  }
  
  .logo-text {
    font-size: 40px;
  }
  
  .arabic-title {
    font-size: 24px;
  }
}
```

## Animations

### Spinner
```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
```

### Button Hover
- translateY(-3px) on hover
- Enhanced shadow
- Smooth 0.3s transition

## Accessibility

- Semantic HTML structure
- Proper label-input associations
- Adequate color contrast ratios
- Focus states with visible borders
- Arabic screen reader support

## Brand Assets

### Logo Text
"إشراق الإيمان" - Ishraq Al-Iman (The Radiance of Faith)

### Course Identity
- Course 02
- خلاصة الفقه الإسلامي (Summary of Islamic Jurisprudence)

### Team Branding
- ZAHRA TEAM
- @campuszahratweet

## Icons & Symbols

- 📹 Video/Meet icon
- ⏰ Time icon
- ☪ Islamic crescent decoration (subtle)

## Integration with Backend

### Configuration Placeholders
```javascript
const SCRIPT_URL = 'YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
const MEET_LINK = 'YOUR_GOOGLE_MEET_LINK_HERE';
```

### Message Handling
- Success messages in Arabic with personalized name
- Error messages translated to Arabic
- Time restriction message: "المحاضرة متاحة فقط من 6:15 صباحاً إلى 7:15 صباحاً"

## Design Philosophy

1. **Cultural Authenticity**: Islamic educational theme
2. **Clarity**: Clean, focused interface
3. **Professionalism**: Polished gradients and shadows
4. **Accessibility**: Easy to use for all users
5. **Branding**: Consistent with Campus Dars identity

## Future Enhancements

Potential additions:
- Animated decorative patterns
- More elaborate Islamic geometric patterns
- Lecturer photo integration
- Multiple language toggle
- Dark mode variant with similar color scheme

---

**Design Created**: September 2026  
**Based On**: Campus Dars Ishraq Al-Iman Poster  
**Theme**: Islamic Educational Platform
