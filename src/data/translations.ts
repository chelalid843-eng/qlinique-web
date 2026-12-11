export type LangCode = 'EN' | 'FR' | 'AR';

export interface TranslationBundle {
  dir: 'ltr' | 'rtl';
  nav: {
    home: string;
    about: string;
    services: string;
    doctors: string;
    reviews: string;
    selectLocation: string;
    bookCta: string;
  };
  locations: string[];
  brandStory: {
    headlineLine1: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    canineStatement: string;
    secondaryParagraph: string;
    playVideoAria: string;
    videoModalTitle: string;
    uxModalTitle: string;
    tabBrandFilm: string;
    tabUxWalkthrough: string;
    downloadMp4: string;
  };
  beforeAfter: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    beforeLabel: string;
    afterLabel: string;
    sliderAria: string;
  };
  footer: {
    filmLabel: string;
    watchVideo: string;
    watchUxVideo: string;
    runLiveUx: string;
    adminPortal: string;
    downloadMp4: string;
    downloadUxMp4: string;
  };
  doctors: {
    kicker: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    viewProfile: string;
    bookWithDoctor: string;
    closeProfile: string;
    credentialsLabel: string;
    languagesLabel: string;
    focusLabel: string;
    items: {
      id: string;
      name: string;
      role: string;
      branchIdx: number;
      serviceIdx: number;
      experience: string;
      regCode: string;
      languages: string;
      image: string;
      bio: string;
      credentials: string[];
      focusAreas: string[];
    }[];
  };
  booking: {
    kicker: string;
    title: string;
    subtitle: string;
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    requestedDoctorTag: string;
    submitButton: string;
    services: string[];
    timeSlots: string[];
    errorFirstName: string;
    errorLastName: string;
    errorPhone: string;
    successTitle: string;
    successRefLabel: string;
    successBodyPrefix: string;
    successBodyMiddle: string;
    pendingBadge: string;
    scheduledBadge: string;
    cancelledBadge: string;
    completedBadge: string;
    adminWillContactNote: string;
    doneButton: string;
    bookAnotherButton: string;
    recentBookingsTitle: string;
    clearBookings: string;
    openAdminLink: string;
  };
  admin: {
    kicker: string;
    title: string;
    subtitle: string;
    totalLabel: string;
    pendingLabel: string;
    scheduledLabel: string;
    filterAll: string;
    filterPending: string;
    filterScheduled: string;
    filterCancelled: string;
    emptyTitle: string;
    emptyBody: string;
    addSampleRequest: string;
    customerPhoneLabel: string;
    customerServiceLabel: string;
    assignDateLabel: string;
    assignTimeLabel: string;
    assignDoctorLabel: string;
    assignBranchLabel: string;
    adminNoteLabel: string;
    adminNotePlaceholder: string;
    confirmScheduleBtn: string;
    markCompletedBtn: string;
    cancelRequestBtn: string;
    deleteRequestBtn: string;
    errorMissingSchedule: string;
    authChecking: string;
    loginKicker: string;
    loginTitle: string;
    loginSubtitle: string;
    setupKicker: string;
    setupTitle: string;
    setupSubtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    confirmPasswordLabel: string;
    confirmPasswordPlaceholder: string;
    loginSubmitBtn: string;
    setupSubmitBtn: string;
    signingInLabel: string;
    logoutBtn: string;
    signedInAsLabel: string;
    envManagedNotice: string;
    errorInvalidEmail: string;
    errorPasswordMin: string;
    errorPasswordMismatch: string;
    errorInvalidCredentials: string;
    errorGenericAuth: string;
  };
}

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  EN: {
    dir: 'ltr',
    nav: {
      home: 'Home',
      about: 'About us',
      services: 'Services',
      doctors: 'Our Doctors',
      reviews: 'Reviews',
      selectLocation: 'Select Clinic Location',
      bookCta: 'Book Appointment',
    },
    locations: [
      'London — Marylebone High St',
      'London — Chelsea Pavilion',
      'Zurich — Paradeplatz Suite',
    ],
    brandStory: {
      headlineLine1: 'Other clinics smile',
      headlinePrefix: 'We ',
      headlineItalic: 'show',
      headlineSuffix: ' teeth',
      canineStatement:
        "Named after the canine tooth, built for smiles you don't cover with your hand.",
      secondaryParagraph:
        'A polite smile hides more than it shows. We treat, align and restore your teeth until laughing out loud feels natural again — no filters, no covering up.',
      playVideoAria: 'Play clinic story video',
      videoModalTitle: 'KLYKIUM — Presentation Film (HD MP4)',
      uxModalTitle: 'KLYKIUM — Client Pitch UX Walkthrough (HD MP4)',
      tabBrandFilm: 'Brand Film',
      tabUxWalkthrough: 'UX Walkthrough',
      downloadMp4: 'Download MP4',
    },
    beforeAfter: {
      kicker: '04 | BEFORE/AFTER',
      headingLine1: 'See the difference',
      headingLine2: 'for yourself',
      description:
        'Drag the slider to compare the smile our patients came in with and the one they left with.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      sliderAria: 'Drag to compare before and after smile',
    },
    footer: {
      filmLabel: 'Client Pitch Assets (HD MP4 & Interactive Live Demo)',
      watchVideo: 'Brand Film',
      watchUxVideo: 'UX Walkthrough Video',
      runLiveUx: 'Run Live UX Demo',
      adminPortal: 'Admin Schedule',
      downloadMp4: 'Download Brand MP4',
      downloadUxMp4: 'Download UX MP4',
    },
    doctors: {
      kicker: '03 | OUR DOCTORS',
      headingLine1: 'Precision crafted',
      headingLine2: 'by specialists',
      description:
        'Each smile restoration is led directly by senior clinicians trained in biomimetic aesthetics, porcelain artistry, and digital alignment.',
      viewProfile: 'View Profile',
      bookWithDoctor: 'Book Appointment',
      closeProfile: 'Close Profile',
      credentialsLabel: 'Academic & Clinical Credentials',
      languagesLabel: 'Languages',
      focusLabel: 'Clinical Focus',
      items: [
        {
          id: 'dr-elena-vance',
          name: 'Dr. Elena Vance',
          role: 'Clinical Director · Aesthetic Dentistry',
          branchIdx: 0,
          serviceIdx: 3,
          experience: '14 yrs experience',
          regCode: 'GDC 241890',
          languages: 'English · French',
          image: '/src/assets/images/klykium_doctor_lead_woman_1796934582383.jpg',
          bio: 'Specializes in ultra-thin hand-layered porcelain veneers and enamel-preserving whitening calibrated to natural facial proportions.',
          credentials: [
            'BDS (Hons), King’s College London',
            'MSc Aesthetic & Restorative Dentistry, UCL Eastman',
            'Fellow, British Academy of Cosmetic Dentistry',
          ],
          focusAreas: ['Ultra-Thin Porcelain Veneers', 'Enamel Biomimetics', 'Smile Design'],
        },
        {
          id: 'dr-julian-mercer',
          name: 'Dr. Julian Mercer',
          role: 'Senior Prosthodontist · Full-Arch Restoration',
          branchIdx: 1,
          serviceIdx: 0,
          experience: '16 yrs experience',
          regCode: 'GDC 198432',
          languages: 'English · German',
          image: '/src/assets/images/klykium_doctor_prostho_man_1796934582690.jpg',
          bio: 'Leads complex ceramic rehabilitations and functional bite reconstruction, uniting microscopic precision with lifelike translucency.',
          credentials: [
            'DDS, University of Zurich Center of Dental Medicine',
            'Specialist in Prosthodontics, Royal College of Surgeons',
            'International ITI Implant & Ceramic Fellow',
          ],
          focusAreas: ['Full Smile Restoration', 'Ceramic Crowns', 'Occlusal Rehabilitation'],
        },
        {
          id: 'dr-nadia-karim',
          name: 'Dr. Nadia Karim',
          role: 'Lead Orthodontist · Digital Alignment',
          branchIdx: 2,
          serviceIdx: 2,
          experience: '11 yrs experience',
          regCode: 'GDC 273615',
          languages: 'Arabic · English · French',
          image: '/src/assets/images/klykium_doctor_ortho_woman_1796934583615.jpg',
          bio: 'Designs discreet 3D-mapped clear aligner and lingual protocols tailored for adults seeking effortless structural balance without extractions.',
          credentials: [
            'BDS, University of Manchester',
            'MClinDent Orthodontics, Queen Mary University of London',
            'Member, European Orthodontic Society',
          ],
          focusAreas: ['Invisible Alignment', '3D Digital Smile Mapping', 'Retention Architecture'],
        },
      ],
    },
    booking: {
      kicker: 'KLYKIUM · Booking Request',
      title: 'Request Booking',
      subtitle:
        'Enter your name, phone number, and service type — our clinic admin will assign the appointment schedule and call you.',
      firstNameLabel: 'First Name',
      firstNamePlaceholder: 'e.g. Sophia',
      lastNameLabel: 'Last Name',
      lastNamePlaceholder: 'e.g. Laurent',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+44 7700 900123',
      serviceLabel: 'Service Type',
      requestedDoctorTag: 'Requested specialist',
      submitButton: 'Send Booking Request',
      services: [
        'Zirconia Crowns & Dental Implants',
        'Dental Fillings & Restorative Care',
        'Orthodontics & Alignment',
        'Teeth Whitening',
      ],
      timeSlots: ['09:30 AM', '11:00 AM', '02:00 PM', '04:30 PM'],
      errorFirstName: 'Please enter your first name.',
      errorLastName: 'Please enter your last name.',
      errorPhone: 'Please enter a valid phone number.',
      successTitle: 'Booking Request Sent',
      successRefLabel: 'Request Reference',
      successBodyPrefix: 'Thank you,',
      successBodyMiddle:
        'Your request has been received. Our admin team will set your appointment date and time and call you at',
      pendingBadge: 'Pending Admin Scheduling',
      scheduledBadge: 'Scheduled by Admin',
      cancelledBadge: 'Cancelled',
      completedBadge: 'Completed',
      adminWillContactNote: 'Status: Awaiting date & time assignment from clinic admin.',
      doneButton: 'Done',
      bookAnotherButton: 'New Request',
      recentBookingsTitle: 'Your Submitted Requests',
      clearBookings: 'Clear history',
      openAdminLink: 'Admin Schedule Panel',
    },
    admin: {
      kicker: 'KLYKIUM · Clinic Administration',
      title: 'Admin Booking & Schedule Control',
      subtitle:
        'Review incoming customer requests and assign each appointment date, time, doctor, and clinic branch.',
      totalLabel: 'Total Requests',
      pendingLabel: 'Awaiting Schedule',
      scheduledLabel: 'Scheduled',
      filterAll: 'All',
      filterPending: 'Pending',
      filterScheduled: 'Scheduled',
      filterCancelled: 'Cancelled',
      emptyTitle: 'No booking requests yet',
      emptyBody:
        'When a customer sends a booking request and phone number, it appears here for you to assign their appointment.',
      addSampleRequest: 'Add Sample Customer Request',
      customerPhoneLabel: 'Phone Number',
      customerServiceLabel: 'Service Type',
      assignDateLabel: 'Appointment Date',
      assignTimeLabel: 'Appointment Time',
      assignDoctorLabel: 'Assign Doctor',
      assignBranchLabel: 'Assign Clinic Branch',
      adminNoteLabel: 'Admin Note',
      adminNotePlaceholder: 'Preparation instructions or confirmation note...',
      confirmScheduleBtn: 'Set & Confirm Booking',
      markCompletedBtn: 'Mark Completed',
      cancelRequestBtn: 'Cancel',
      deleteRequestBtn: 'Delete',
      errorMissingSchedule: 'Please choose an appointment date and time first.',
      authChecking: 'Verifying admin session...',
      loginKicker: 'KLYKIUM · Admin Access',
      loginTitle: 'Admin Sign In',
      loginSubtitle: 'Enter the clinic admin email and password to manage and schedule bookings.',
      setupKicker: 'KLYKIUM · First-Run Setup',
      setupTitle: 'Set Up Clinic Admin Account',
      setupSubtitle:
        'Create the admin email and password for your control panel. In production, ADMIN_EMAIL and ADMIN_PASSWORD environment secrets override this setup.',
      emailLabel: 'Admin Email',
      emailPlaceholder: 'admin@klykium.com',
      passwordLabel: 'Password',
      passwordPlaceholder: '••••••••',
      confirmPasswordLabel: 'Confirm Password',
      confirmPasswordPlaceholder: 'Repeat password (min 8 chars)',
      loginSubmitBtn: 'Sign In to Control Panel',
      setupSubmitBtn: 'Save Admin Credentials & Enter',
      signingInLabel: 'Verifying...',
      logoutBtn: 'Sign Out',
      signedInAsLabel: 'Signed in as',
      envManagedNotice: 'Protected via server credentials',
      errorInvalidEmail: 'Please enter a valid email address.',
      errorPasswordMin: 'Password must be at least 8 characters.',
      errorPasswordMismatch: 'Passwords do not match.',
      errorInvalidCredentials: 'Incorrect email or password.',
      errorGenericAuth: 'Authentication failed. Please try again.',
    },
  },
  FR: {
    dir: 'ltr',
    nav: {
      home: 'Accueil',
      about: 'À propos',
      services: 'Services',
      doctors: 'Nos Médecins',
      reviews: 'Avis',
      selectLocation: 'Choisir une clinique',
      bookCta: 'Réserver',
    },
    locations: [
      'Londres — Marylebone High St',
      'Londres — Chelsea Pavilion',
      'Zurich — Paradeplatz Suite',
    ],
    brandStory: {
      headlineLine1: 'Les autres sourient',
      headlinePrefix: 'Nous ',
      headlineItalic: 'montrons',
      headlineSuffix: ' les dents',
      canineStatement:
        'Nommée d’après la canine, conçue pour des sourires que l’on ne cache plus avec la main.',
      secondaryParagraph:
        'Un sourire poli cache souvent plus qu’il n’en montre. Nous soignons, alignons et restaurons vos dents jusqu’à ce que rire aux éclats redevienne naturel — sans filtres.',
      playVideoAria: 'Lire la vidéo de la clinique',
      videoModalTitle: 'KLYKIUM — Film de Présentation (HD MP4)',
      uxModalTitle: 'KLYKIUM — Démo Expérience Utilisateur (HD MP4)',
      tabBrandFilm: 'Film Marque',
      tabUxWalkthrough: 'Démo UX Client',
      downloadMp4: 'Télécharger MP4',
    },
    beforeAfter: {
      kicker: '04 | AVANT/APRÈS',
      headingLine1: 'Constatez la différence',
      headingLine2: 'par vous-même',
      description:
        'Faites glisser le curseur pour comparer le sourire initial de nos patients et le résultat final.',
      beforeLabel: 'Avant',
      afterLabel: 'Après',
      sliderAria: 'Glisser pour comparer avant et après',
    },
    footer: {
      filmLabel: 'Supports de Présentation Client (HD MP4 & Démo Live)',
      watchVideo: 'Film Marque',
      watchUxVideo: 'Vidéo Démo UX',
      runLiveUx: 'Lancer Démo UX Live',
      adminPortal: 'Espace Admin',
      downloadMp4: 'Télécharger Film',
      downloadUxMp4: 'Télécharger Démo UX',
    },
    doctors: {
      kicker: '03 | NOS MÉDECINS',
      headingLine1: 'La précision par',
      headingLine2: 'nos spécialistes',
      description:
        'Chaque restauration du sourire est dirigée par des praticiens chevronnés formés à l’esthétique biomimétique et à l’alignement numérique.',
      viewProfile: 'Voir le Profil',
      bookWithDoctor: 'Réserver',
      closeProfile: 'Fermer',
      credentialsLabel: 'Diplômes & Parcours',
      languagesLabel: 'Langues',
      focusLabel: 'Domaines Clés',
      items: [
        {
          id: 'dr-elena-vance',
          name: 'Dr Elena Vance',
          role: 'Directrice Clinique · Dentisterie Esthétique',
          branchIdx: 0,
          serviceIdx: 3,
          experience: '14 ans d’expérience',
          regCode: 'GDC 241890',
          languages: 'Anglais · Français',
          image: '/src/assets/images/klykium_doctor_lead_woman_1796934582383.jpg',
          bio: 'Spécialisée dans les facettes en céramique ultra-fines et le blanchiment respectueux de l’émail adapté à l’harmonie du visage.',
          credentials: [
            'BDS (Hons), King’s College London',
            'MSc Dentisterie Esthétique, UCL Eastman',
            'Membre, British Academy of Cosmetic Dentistry',
          ],
          focusAreas: ['Facettes Céramiques', 'Biomimétique de l’Émail', 'Design du Sourire'],
        },
        {
          id: 'dr-julian-mercer',
          name: 'Dr Julian Mercer',
          role: 'Prothésiste Senior · Restauration Globale',
          branchIdx: 1,
          serviceIdx: 0,
          experience: '16 ans d’expérience',
          regCode: 'GDC 198432',
          languages: 'Anglais · Allemand',
          image: '/src/assets/images/klykium_doctor_prostho_man_1796934582690.jpg',
          bio: 'Dirige les réhabilitations complètes en céramique et la reconstruction fonctionnelle avec une précision microscopique.',
          credentials: [
            'DDS, Université de Zurich',
            'Spécialiste en Prothèse, Royal College of Surgeons',
            'Fellow International ITI',
          ],
          focusAreas: ['Restauration Complète', 'Couronnes Céramiques', 'Occlusodontie'],
        },
        {
          id: 'dr-nadia-karim',
          name: 'Dr Nadia Karim',
          role: 'Orthodontiste Principale · Alignement 3D',
          branchIdx: 2,
          serviceIdx: 2,
          experience: '11 ans d’expérience',
          regCode: 'GDC 273615',
          languages: 'Arabe · Anglais · Français',
          image: '/src/assets/images/klykium_doctor_ortho_woman_1796934583615.jpg',
          bio: 'Conçoit des protocoles d’aligneurs transparents guidés en 3D pour restaurer l’équilibre structurel avec discrétion.',
          credentials: [
            'BDS, Université de Manchester',
            'MClinDent Orthodontie, Queen Mary University',
            'Membre, European Orthodontic Society',
          ],
          focusAreas: ['Alignement Invisible', 'Cartographie 3D', 'Contention Esthétique'],
        },
      ],
    },
    booking: {
      kicker: 'KLYKIUM · Demande de Réservation',
      title: 'Demander une Réservation',
      subtitle:
        'Indiquez uniquement votre prénom, nom, téléphone et soin souhaité — l’administrateur fixera le rendez-vous.',
      firstNameLabel: 'Prénom',
      firstNamePlaceholder: 'ex. Sophia',
      lastNameLabel: 'Nom',
      lastNamePlaceholder: 'ex. Laurent',
      phoneLabel: 'Numéro de téléphone',
      phonePlaceholder: '+44 7700 900123',
      serviceLabel: 'Type de soin',
      requestedDoctorTag: 'Praticien demandé',
      submitButton: 'Envoyer la Demande',
      services: [
        'Couronnes Zircone & Implants Dentaires',
        'Soins & Obturations Dentaires',
        'Orthodontie',
        'Blanchiment Dentaire',
      ],
      timeSlots: ['09:30', '11:00', '14:00', '16:30'],
      errorFirstName: 'Veuillez saisir votre prénom.',
      errorLastName: 'Veuillez saisir votre nom.',
      errorPhone: 'Veuillez saisir un numéro de téléphone valide.',
      successTitle: 'Demande Envoyée',
      successRefLabel: 'Référence',
      successBodyPrefix: 'Merci,',
      successBodyMiddle:
        'Votre demande a été transmise. L’administrateur fixera votre créneau et vous appellera au',
      pendingBadge: 'En attente de validation Admin',
      scheduledBadge: 'Créneau fixé par l’Admin',
      cancelledBadge: 'Annulé',
      completedBadge: 'Terminé',
      adminWillContactNote: 'Statut : En attente de planification par l’administrateur.',
      doneButton: 'Terminer',
      bookAnotherButton: 'Nouvelle demande',
      recentBookingsTitle: 'Vos demandes envoyées',
      clearBookings: 'Effacer',
      openAdminLink: 'Portail Admin (Planification)',
    },
    admin: {
      kicker: 'KLYKIUM · Administration',
      title: 'Gestion & Planification des Réservations',
      subtitle:
        'Consultez les demandes des patients et attribuez la date, l’heure, le médecin et la clinique.',
      totalLabel: 'Total Demandes',
      pendingLabel: 'À planifier',
      scheduledLabel: 'Planifiées',
      filterAll: 'Toutes',
      filterPending: 'En attente',
      filterScheduled: 'Planifiées',
      filterCancelled: 'Annulées',
      emptyTitle: 'Aucune demande reçue',
      emptyBody:
        'Les demandes envoyées par les clients apparaîtront ici pour que vous puissiez définir le rendez-vous.',
      addSampleRequest: 'Ajouter une demande test',
      customerPhoneLabel: 'Téléphone',
      customerServiceLabel: 'Type de soin',
      assignDateLabel: 'Date du rendez-vous',
      assignTimeLabel: 'Heure',
      assignDoctorLabel: 'Médecin assigné',
      assignBranchLabel: 'Clinique assignée',
      adminNoteLabel: 'Note Admin',
      adminNotePlaceholder: 'Instructions ou note de confirmation...',
      confirmScheduleBtn: 'Fixer et Confirmer',
      markCompletedBtn: 'Terminé',
      cancelRequestBtn: 'Annuler',
      deleteRequestBtn: 'Supprimer',
      errorMissingSchedule: 'Veuillez choisir une date et une heure.',
      authChecking: 'Vérification de la session...',
      loginKicker: 'KLYKIUM · Accès Administrateur',
      loginTitle: 'Connexion Administrateur',
      loginSubtitle:
        'Saisissez l’e-mail et le mot de passe administrateur pour accéder au planning.',
      setupKicker: 'KLYKIUM · Configuration Initiale',
      setupTitle: 'Créer le Compte Administrateur',
      setupSubtitle:
        'Définissez l’e-mail et le mot de passe administrateur. En production, les variables ADMIN_EMAIL et ADMIN_PASSWORD priment sur cette configuration.',
      emailLabel: 'E-mail Administrateur',
      emailPlaceholder: 'admin@klykium.com',
      passwordLabel: 'Mot de passe',
      passwordPlaceholder: '••••••••',
      confirmPasswordLabel: 'Confirmer le mot de passe',
      confirmPasswordPlaceholder: 'Répéter (8 caractères min.)',
      loginSubmitBtn: 'Se Connecter',
      setupSubmitBtn: 'Enregistrer et Accéder',
      signingInLabel: 'Vérification...',
      logoutBtn: 'Déconnexion',
      signedInAsLabel: 'Connecté :',
      envManagedNotice: 'Protégé par le serveur',
      errorInvalidEmail: 'Veuillez saisir un e-mail valide.',
      errorPasswordMin: 'Le mot de passe doit contenir au moins 8 caractères.',
      errorPasswordMismatch: 'Les mots de passe ne correspondent pas.',
      errorInvalidCredentials: 'E-mail ou mot de passe incorrect.',
      errorGenericAuth: 'Échec de l’authentification. Veuillez réessayer.',
    },
  },
  AR: {
    dir: 'rtl',
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'الخدمات',
      doctors: 'أطباؤنا',
      reviews: 'النتائج',
      selectLocation: 'اختر فرع العيادة',
      bookCta: 'حجز موعد',
    },
    locations: [
      'لندن — ماريليبون هاي ستريت',
      'لندن — تشيلسي بافيليون',
      'زيورخ — جناح باراديبلاتز',
    ],
    brandStory: {
      headlineLine1: 'العيادات الأخرى تبتسم',
      headlinePrefix: 'ونحن ',
      headlineItalic: 'نُظهر',
      headlineSuffix: ' جودة الأسنان',
      canineStatement:
        'سُمّيت على اسم الناب، وصُممت لابتساماتٍ لا تضطر لإخفائها بيدك.',
      secondaryParagraph:
        'الابتسامة المتكلّفة تخفي أكثر مما تُظهر. نحن نعالج، ونقوّم، ونرمّم أسنانك حتى يعود الضحك من القلب طبيعياً من جديد — بلا فلاتر ولا إخفاء.',
      playVideoAria: 'تشغيل الفيديو التقديمي للعيادة',
      videoModalTitle: 'KLYKIUM — الفيديو التقديمي (HD MP4)',
      uxModalTitle: 'KLYKIUM — فيديو تجربة المستخدم لعرض العميل (HD MP4)',
      tabBrandFilm: 'الفيديو التعريفي',
      tabUxWalkthrough: 'فيديو تجربة المستخدم (UX)',
      downloadMp4: 'تحميل الفيديو MP4',
    },
    beforeAfter: {
      kicker: '04 | قبل / بعد',
      headingLine1: 'شاهد الفرق',
      headingLine2: 'بنفسك',
      description:
        'اسحب المؤشر للمقارنة بين الابتسامة التي دخل بها مرضانا والابتسامة التي غادروا بها.',
      beforeLabel: 'قبل',
      afterLabel: 'بعد',
      sliderAria: 'اسحب للمقارنة بين الابتسامة قبل وبعد العلاج',
    },
    footer: {
      filmLabel: 'ملفات العرض للعميل (فيديو تجربة المستخدم MP4 + جولة حية)',
      watchVideo: 'الفيديو التعريفي',
      watchUxVideo: 'فيديو تجربة المستخدم (UX)',
      runLiveUx: 'تشغيل جولة UX مباشرة',
      adminPortal: 'لوحة تحكم الأدمن',
      downloadMp4: 'تحميل التعريفي',
      downloadUxMp4: 'تحميل فيديو UX (MP4)',
    },
    doctors: {
      kicker: '03 | أطباؤنا',
      headingLine1: 'دقة طبية',
      headingLine2: 'بأيدٍ خبيرة',
      description:
        'يقود كل خطة علاجية أطباء استشاريون متخصصون في طب الأسنان التجميلي الترميمي، القشور الخزفية الدقيقة، والتقويم الرقمي.',
      viewProfile: 'عرض الملف الشخصي',
      bookWithDoctor: 'حجز مع الطبيب',
      closeProfile: 'إغلاق الملف',
      credentialsLabel: 'المؤهلات والاعتمادات العلمية',
      languagesLabel: 'اللغات',
      focusLabel: 'التخصصات الدقيقة',
      items: [
        {
          id: 'dr-elena-vance',
          name: 'د. إيلينا فانس',
          role: 'المديرة الطبية · طب الأسنان التجميلي',
          branchIdx: 0,
          serviceIdx: 3,
          experience: 'خبرة 14 عاماً',
          regCode: 'GDC 241890',
          languages: 'الإنجليزية · الفرنسية',
          image: '/src/assets/images/klykium_doctor_lead_woman_1796934582383.jpg',
          bio: 'متخصصة في القشور الخزفية فائقة الرقة وتبييض الأسنان المحافظ على طبقة المينا بتناغم دقيق مع ملامح الوجه.',
          credentials: [
            'بكالوريوس طب وجراحة الأسنان بمرتبة الشرف — كلية كينجز لندن',
            'ماجستير طب الأسنان التجميلي والترميمي — جامعة UCL إيستمان',
            'زمالة الأكاديمية البريطانية لطب الأسنان التجميلي',
          ],
          focusAreas: ['القشور الخزفية الدقيقة', 'ترميم المينا الحيوي', 'تصميم الابتسامة'],
        },
        {
          id: 'dr-julian-mercer',
          name: 'د. جوليان ميرسر',
          role: 'أخصائي أول التركيبات · ترميم الابتسامة الكامل',
          branchIdx: 1,
          serviceIdx: 0,
          experience: 'خبرة 16 عاماً',
          regCode: 'GDC 198432',
          languages: 'الإنجليزية · الألمانية',
          image: '/src/assets/images/klykium_doctor_prostho_man_1796934582690.jpg',
          bio: 'يقود حالات إعادة تأهيل الفم الكاملة والتركيبات الخزفية الدقيقة، جامعاً بين الدقة المجهرية والشفافية الطبيعية للأسنان.',
          credentials: [
            'دكتوراه في طب الأسنان — مركز جامعة زيورخ لطب الأسنان',
            'أخصائي التركيبات السنية — الكلية الملكية للجراحين',
            'زمالة دولية في زراعة وترميم الخزف (ITI)',
          ],
          focusAreas: ['ترميم الابتسامة الكامل', 'التيجان الخزفية', 'إعادة تأهيل الإطباق'],
        },
        {
          id: 'dr-nadia-karim',
          name: 'د. نادية كريم',
          role: 'رئيسة قسم التقويم · التقويم الشفاف الرقمي',
          branchIdx: 2,
          serviceIdx: 2,
          experience: 'خبرة 11 عاماً',
          regCode: 'GDC 273615',
          languages: 'العربية · الإنجليزية · الفرنسية',
          image: '/src/assets/images/klykium_doctor_ortho_woman_1796934583615.jpg',
          bio: 'تصمم خطط التقويم الشفاف ثلاثي الأبعاد لإعادة تناسق الأسنان بدقة وراحة تامة دون التأثير على المظهر اليومي.',
          credentials: [
            'بكالوريوس طب وجراحة الأسنان — جامعة مانشستر',
            'ماجستير سريري في تقويم الأسنان — جامعة كوين ماري لندن',
            'عضو الجمعية الأوروبية لتقويم الأسنان',
          ],
          focusAreas: ['تقويم الأسنان الشفاف', 'التخطيط الرقمي ثلاثي الأبعاد', 'تثبيت النتائج'],
        },
      ],
    },
    booking: {
      kicker: 'KLYKIUM · طلب حجز',
      title: 'إرسال طلب حجز',
      subtitle:
        'أدخل الاسم، اللقب، رقم الهاتف، ونوع الخدمة — وسيقوم الأدمن بتحديد موعد الحجز والتواصل معك.',
      firstNameLabel: 'الاسم',
      firstNamePlaceholder: 'مثال: سارة',
      lastNameLabel: 'اللقب',
      lastNamePlaceholder: 'مثال: المنصور',
      phoneLabel: 'رقم الهاتف',
      phonePlaceholder: '+966 55 123 4567',
      serviceLabel: 'نوع الخدمة',
      requestedDoctorTag: 'الطبيب المطلوب',
      submitButton: 'إرسال طلب الحجز',
      services: [
        'تركيبات الزيركون أو زراعة الأسنان',
        'حشو وعلاج الأسنان',
        'تقويم الأسنان',
        'تبييض الأسنان',
      ],
      timeSlots: ['09:30 صباحاً', '11:00 صباحاً', '02:00 مساءً', '04:30 مساءً'],
      errorFirstName: 'يرجى إدخال الاسم.',
      errorLastName: 'يرجى إدخال اللقب.',
      errorPhone: 'يرجى إدخال رقم هاتف صحيح.',
      successTitle: 'تم إرسال طلب الحجز بنجاح',
      successRefLabel: 'رقم الطلب',
      successBodyPrefix: 'شكراً لك،',
      successBodyMiddle:
        'تم استلام طلبك بنجاح. سيقوم الأدمن بتحديد موعد الحجز والتواصل معك على الرقم',
      pendingBadge: 'بانتظار تحديد الموعد من الأدمن',
      scheduledBadge: 'تم تحديد الموعد من الأدمن',
      cancelledBadge: 'ملغي',
      completedBadge: 'مكتمل',
      adminWillContactNote: 'الحالة: قيد الانتظار لتحديد التاريخ والوقت من قِبل الإدارة.',
      doneButton: 'إغلاق',
      bookAnotherButton: 'إرسال طلب جديد',
      recentBookingsTitle: 'طلبات الحجز المرسلة',
      clearBookings: 'مسح السجل',
      openAdminLink: 'لوحة تحكم الأدمن لتحديد المواعيد',
    },
    admin: {
      kicker: 'KLYKIUM · إدارة المواعيد',
      title: 'لوحة تحكم الأدمن — تحديد الحجوزات',
      subtitle:
        'استعرض طلبات الزبائن ومعلومات الاتصال، وحدد لكل طلب التاريخ والوقت والطبيب وفرع العيادة.',
      totalLabel: 'إجمالي الطلبات',
      pendingLabel: 'بانتظار التحديد',
      scheduledLabel: 'مواعيد محددة',
      filterAll: 'الكل',
      filterPending: 'بانتظار التحديد',
      filterScheduled: 'تم التحديد',
      filterCancelled: 'ملغاة',
      emptyTitle: 'لا توجد طلبات حجز حالياً',
      emptyBody:
        'عندما يرسل الزبون طلبه ورقم الهاتف ستظهر هنا ليتمكن الأدمن من تحديد موعد الحجز.',
      addSampleRequest: 'إضافة طلب تجريبي',
      customerPhoneLabel: 'رقم الهاتف',
      customerServiceLabel: 'نوع الخدمة',
      assignDateLabel: 'تحديد التاريخ',
      assignTimeLabel: 'تحديد الوقت',
      assignDoctorLabel: 'تحديد الطبيب',
      assignBranchLabel: 'تحديد الفرع',
      adminNoteLabel: 'ملاحظة الأدمن',
      adminNotePlaceholder: 'ملاحظة للزبون أو تعليمات قبل الحضور...',
      confirmScheduleBtn: 'تثبيت وتأكيد الموعد',
      markCompletedBtn: 'تمت الزيارة',
      cancelRequestBtn: 'إلغاء',
      deleteRequestBtn: 'حذف',
      errorMissingSchedule: 'يرجى تحديد التاريخ والوقت قبل تأكيد الموعد.',
      authChecking: 'جاري التحقق من جلسة الأدمن...',
      loginKicker: 'KLYKIUM · دخول الإدارة',
      loginTitle: 'تسجيل دخول الأدمن',
      loginSubtitle:
        'أدخل البريد الإلكتروني وكلمة السر الخاصة بالأدمن للوصول إلى لوحة التحكم وإدارة الحجوزات.',
      setupKicker: 'KLYKIUM · الإعداد لأول مرة',
      setupTitle: 'إنشاء حساب الأدمن لأول مرة',
      setupSubtitle:
        'حدّد البريد الإلكتروني وكلمة السر للدخول إلى لوحة التحكم. عند النشر الفعلي يمكن ضبطهما أيضاً عبر أسرار الخادم (ADMIN_EMAIL و ADMIN_PASSWORD).',
      emailLabel: 'البريد الإلكتروني للأدمن',
      emailPlaceholder: 'admin@klykium.com',
      passwordLabel: 'كلمة السر',
      passwordPlaceholder: '••••••••',
      confirmPasswordLabel: 'تأكيد كلمة السر',
      confirmPasswordPlaceholder: 'أعد كتابة كلمة السر (8 أحرف على الأقل)',
      loginSubmitBtn: 'دخول إلى لوحة التحكم',
      setupSubmitBtn: 'حفظ بيانات الأدمن والدخول',
      signingInLabel: 'جاري التحقق...',
      logoutBtn: 'تسجيل الخروج',
      signedInAsLabel: 'مسجّل الدخول:',
      envManagedNotice: 'حماية بالتحقق على الخادم',
      errorInvalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errorPasswordMin: 'يجب أن تتكون كلمة السر من 8 أحرف على الأقل.',
      errorPasswordMismatch: 'كلمتا السر غير متطابقتين.',
      errorInvalidCredentials: 'البريد الإلكتروني أو كلمة السر غير صحيحة.',
      errorGenericAuth: 'تعذر إتمام تسجيل الدخول. يرجى المحاولة مجدداً.',
    },
  },
};
