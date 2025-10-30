# DMarke - Setup Instructions

## Changes Implemented

### 1. **Brand Update - DMAKE → DMarke**
- Updated all references from "DMAKE" to "DMarke" throughout the entire website
- Integrated new DMarke logo in header, footer, and loading screen
- Updated HTML meta tags and page title

### 2. **Color Scheme - Dark Navy & Gold Theme**
- **Primary Colors:**
  - Dark Navy: `#0A1F44`
  - Navy: `#0D2847`
  - Gold: `#D4AF37`
  - Gold Light: `#F4D03F`
- Replaced all blue colors with sophisticated dark navy and gold accents
- Updated gradients, buttons, borders, and hover effects

### 3. **Portfolio Section - Real Projects**
Your 3 real projects are now live:
- **ENEM Prime 2025** - Educational platform
- **Magnata Winery** - Luxury winery website
- **Sistema de Gestão de Empréstimos** - Loan management system

All projects are clickable and link to the actual websites!

### 4. **Email Integration with Resend**
**Setup Required:**
1. Create a free account at [https://resend.com](https://resend.com)
2. Get your API key from the Resend dashboard
3. Add it to Supabase Edge Function Secrets:
   - Go to your Supabase project dashboard
   - Navigate to Edge Functions → Secrets
   - Add secret: `RESEND_API_KEY` with your API key value

**How it works:**
- Form submissions are saved to Supabase database
- Email notifications are sent to `contato.dmakepro@gmail.com`
- Beautiful HTML email template with your brand colors
- Automatic source tracking (referrer, UTM parameters)

### 5. **Tracking Pixels Infrastructure**
Location: `src/components/TrackingPixels.tsx`

**To activate tracking pixels:**
1. Open `TrackingPixels.tsx`
2. Replace placeholder IDs with your actual IDs:
   ```typescript
   loadFacebookPixel('YOUR_FACEBOOK_PIXEL_ID');
   loadGoogleAnalytics('YOUR_GA_MEASUREMENT_ID');
   loadTikTokPixel('YOUR_TIKTOK_PIXEL_ID');
   loadGoogleTagManager('YOUR_GTM_ID');
   ```

### 6. **Database Tables Created**

**`portfolio_projects`** - Manage portfolio projects
- Can be updated via database or future admin panel
- Fields: title, client, description, image_url, project_url, tags, display_order, is_active

**`tracking_pixels`** - Store tracking pixel configurations
- pixel_type: facebook, google, tiktok, gtm
- pixel_id: your tracking ID
- is_active: enable/disable pixels

**Enhanced `leads` table** - Now tracks:
- source (referrer or 'direct')
- utm_campaign, utm_source, utm_medium, utm_content, utm_term
- referrer URL

### 7. **Portfolio Image Management**
To change portfolio images in the future:

**Option 1: Database Update**
```sql
UPDATE portfolio_projects
SET image_url = 'https://your-image-url.com/image.jpg'
WHERE title = 'Project Name';
```

**Option 2: Via Supabase Dashboard**
1. Go to Supabase → Table Editor → `portfolio_projects`
2. Edit the `image_url` field
3. Paste new image URL

## Next Steps

### Immediate Actions:
1. **Configure Resend Email API** (see section 4 above)
2. **Add Your Tracking Pixel IDs** (see section 5 above)

### Optional Enhancements:
- Create admin panel for easy portfolio management
- Add custom domain to Resend for branded emails (from@dmarke.com)
- Set up conversion tracking events
- Create email templates for automated responses to leads

## Testing

### Test Email Functionality:
1. Fill out contact form on your site
2. Check `contato.dmakepro@gmail.com` for email notification
3. Verify lead was saved in Supabase → `leads` table

### Test Tracking:
1. Visit site with UTM parameters: `?utm_source=google&utm_campaign=test`
2. Submit contact form
3. Check database - UTM data should be recorded

## Support

All changes are production-ready and the build completed successfully!

Your site now features:
✅ Professional dark navy & gold branding
✅ Real portfolio projects with working links
✅ Email notifications for all contact form submissions
✅ Complete tracking infrastructure for marketing campaigns
✅ Database structure for future admin panel development
