export type LegalSection = [string, string[], string[]?];

export type LegalDocument = {
  title: string;
  sections: LegalSection[];
};

const contact = 'For questions, please contact us at info@aeroinedutech.in or +91 9176209914.';

export const LEGAL: Record<'terms' | 'privacy' | 'refund', LegalDocument> = {
  terms: {
    title: 'Terms & Conditions',
    sections: [
      [
        '1. Acceptance of Terms',
        [
          'By accessing and using the Aeroin EduTech website, you accept and agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.',
        ],
      ],
      [
        '2. Course Enrollment',
        [
          'Enrollment in any course is confirmed only upon successful completion of payment through Razorpay. The website does not store enrollment records or student data persistently. Payment processing is handled entirely by Razorpay.',
        ],
      ],
      [
        '3. Pricing',
        [
          'All course fees are listed in Indian Rupees (INR) and are inclusive of GST. The amount displayed at the time of enrollment is the final amount charged. No additional GST or hidden charges are applied.',
        ],
      ],
      [
        '4. Program Duration',
        [
          'Courses are offered in four duration options: 15 Days, 4 Weeks, 8 Weeks, and 3 Months. The selected duration determines the program fee and the access period.',
        ],
      ],
      [
        '5. Payment Security',
        [
          "All payments are processed securely through Razorpay. Aeroin EduTech does not store credit card numbers, payment details, or transaction records locally. Payment verification is performed server-side using Razorpay's signature verification.",
        ],
      ],
      [
        '6. Course Content',
        [
          'Course content, curriculum and project details are provided for educational purposes. Learners are expected to adhere to academic integrity and not redistribute copyrighted materials.',
        ],
      ],
      [
        '7. Changes to Terms',
        [
          'Aeroin EduTech reserves the right to modify these Terms and Conditions at any time. Continued use of the website constitutes acceptance of the updated terms.',
        ],
      ],
      [
        '8. Contact',
        [
          'For questions regarding these Terms, please contact us at info@aeroinedutech.in or +91 9176209914.',
        ],
      ],
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    sections: [
      [
        '1. Overview',
        [
          'Aeroin EduTech is committed to protecting your privacy. This Privacy Policy explains how we handle information when you use our website. We do not maintain a database of user accounts, student records, or enrollment data.',
        ],
      ],
      [
        '2. No Persistent Data Storage',
        [
          'This website does not store student names, phone numbers, email addresses, institution details, enrollment records, or payment records in any local database. The website is designed to facilitate course discovery and payment only.',
        ],
      ],
      [
        '3. Payment Information',
        [
          'All payment transactions are processed by Razorpay, our third-party payment gateway. Aeroin EduTech does not collect, store, or process credit card numbers or other payment credentials. Payment-related information is handled solely by Razorpay in accordance with their privacy policy and security standards.',
        ],
      ],
      [
        '4. Contact Form',
        [
          'The contact form on this website does not store submissions in a database. When you submit the form, it opens your email client with the message pre-filled to be sent to our email address. No data is retained on our servers.',
        ],
      ],
      [
        '5. Cookies and Analytics',
        [
          'The website may use essential cookies for functionality. We do not use cookies to track or store personal information persistently.',
        ],
      ],
      [
        '6. Third-Party Services',
        [
          "We use Razorpay for payment processing. Please refer to Razorpay's privacy policy for information on how they handle payment data.",
        ],
      ],
      [
        '7. Contact',
        [
          'For privacy-related questions, please contact us at info@aeroinedutech.in or +91 9176209914.',
        ],
      ],
    ],
  },
  refund: {
    title: 'Refund Policy',
    sections: [
      [
        '1. General Policy',
        [
          'All payments made to Aeroin EduTech are processed through Razorpay. Due to the nature of our educational programs, refund requests are subject to the terms outlined below.',
        ],
      ],
      [
        '2. Refund Eligibility',
        ['Refund requests may be considered under the following circumstances:'],
        [
          'Duplicate payment for the same course and duration.',
          'Payment failure where the amount was debited but enrollment was not confirmed.',
          'Request made within 48 hours of payment, prior to course access being granted.',
        ],
      ],
      [
        '3. Non-Refundable Scenarios',
        ['The following are not eligible for refunds:'],
        [
          'Refund requests made after course content or access has been provided.',
          'Requests made beyond 48 hours of payment.',
          'Failure to complete the course within the selected duration.',
          'Change of mind after accessing course materials.',
        ],
      ],
      [
        '4. Refund Process',
        [
          'To request a refund, please contact us at info@aeroinedutech.in or +91 9176209914 with your Razorpay Payment ID and course details. Approved refunds will be processed back to the original payment method through Razorpay within 7–10 business days.',
        ],
      ],
      [
        '5. Disputes',
        [
          'For any payment disputes, please first contact Aeroin EduTech. If the issue remains unresolved, disputes may be raised with Razorpay as per their dispute resolution process.',
        ],
      ],
      ['6. Contact', [contact]],
    ],
  },
};
