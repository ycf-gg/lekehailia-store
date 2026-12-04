/* ================================================
   I18N — Arabic (default, RTL) / French (LTR)
   Prices in Algerian Dinar (DZD / دج)
   ================================================ */

const I18n = (() => {
    const STORAGE_KEY = 'natural_store_lang';
    const SUPPORTED_LANGS = ['ar', 'fr'];

    function _normalizeLang(langCode) {
        return SUPPORTED_LANGS.includes(langCode) ? langCode : 'ar';
    }

    let _currentLang = _normalizeLang(localStorage.getItem(STORAGE_KEY));

    const translations = {
        'site.name': {
            ar: 'الكحايلية',
            fr: 'El Kahailia'
        },
        'site.tagline': { ar: '١٠٠٪ طبيعي وعضوي', fr: '100% Naturel & Bio' },
        'site.title': { ar: 'الكحايلية — منتجات طبيعية فاخرة', fr: 'El Kahailia — Produits Naturels de Luxe' },
        'site.meta.desc': {
            ar: 'اكتشف أفضل المنتجات الطبيعية: أعشاب، بهارات، عسل، منتجات العناية والعافية. توصيل لجميع ولايات الجزائر.',
            fr: 'Découvrez les meilleurs produits naturels : herbes, épices, miel, soins et bien-être. Livraison dans les 58 wilayas d\'Algérie.'
        },

        // NAV
        'nav.home': { ar: 'الرئيسية', fr: 'Accueil' },
        'nav.categories': { ar: 'الأقسام', fr: 'Catégories' },
        'nav.cart': { ar: 'السلة', fr: 'Panier' },
        'nav.orders': { ar: 'طلباتي', fr: 'Commandes' },
        'nav.more': { ar: 'المزيد', fr: 'Plus' },
        'nav.admin': { ar: 'التحكم', fr: 'Admin' },
        'nav.aria': { ar: 'التنقل الرئيسي', fr: 'Navigation principale' },

        // HERO
        'hero.badge': { ar: '🌿 ١٠٠٪ منتجات طبيعية', fr: '🌿 Produits 100% Naturels' },
        'hero.title': { ar: 'اكتشف محل \nالكحايلية', fr: 'Découvrez la boutique \nEl Kahailia' },
        'hero.desc': {
            ar: 'أعشاب فاخرة، عسل طبيعي، خلطات صحية ومنتجات العناية — كلها من أجود ما تقدمه الطبيعة.',
            fr: 'Herbes raffinées, miel pur, mélanges bien-être et soins — le meilleur de la nature.'
        },
        'hero.shop': { ar: 'تسوق الآن', fr: 'Acheter maintenant' },

        // SECTIONS
        'sections.categories': { ar: 'تصفح الأقسام', fr: 'Parcourir les catégories' },
        'sections.featured': { ar: 'الأكثر مبيعاً', fr: 'Meilleures ventes' },
        'sections.all': { ar: 'عرض الكل', fr: 'Voir tout' },
        'sections.why': { ar: 'لماذا نحن؟', fr: 'Pourquoi nous ?' },
        'sections.allcats': { ar: 'جميع الأقسام', fr: 'Toutes les catégories' },

        // FEATURES
        'feature.natural': { ar: 'طبيعي ١٠٠٪', fr: '100% Naturel' },
        'feature.natural.text': { ar: 'جميع المنتجات من مصادر طبيعية موثوقة', fr: 'Tous nos produits proviennent de sources naturelles fiables' },
        'feature.tested': { ar: 'مختبر معملياً', fr: 'Testé en laboratoire' },
        'feature.tested.text': { ar: 'كل دفعة مختبرة للنقاء والسلامة', fr: 'Chaque lot est testé pour sa pureté et sa sécurité' },
        'feature.delivery': { ar: 'توصيل سريع', fr: 'Livraison rapide' },
        'feature.delivery.text': { ar: 'توصيل لجميع ولايات الجزائر', fr: 'Livraison vers les 58 wilayas d\'Algérie' },
        'feature.eco': { ar: 'صديق للبيئة', fr: 'Écoresponsable' },
        'feature.eco.text': { ar: 'تغليف مستدام وصديق للبيئة', fr: 'Emballage durable et respectueux de l\'environnement' },

        // CATEGORIES
        'cat.herbs-spices': { ar: 'أعشاب وبهارات', fr: 'Herbes & Épices' },
        'cat.herbs-spices.desc': { ar: 'أعشاب عضوية فاخرة وبهارات عطرية', fr: 'Herbes bio de qualité et épices aromatiques' },
        'cat.honey': { ar: 'منتجات العسل', fr: 'Produits de la Ruche' },
        'cat.honey.desc': { ar: 'عسل طبيعي خام ومنتجات النحل', fr: 'Miel pur brut et produits dérivés de la ruche' },
        'cat.weight-gain': { ar: 'خلطات التسمين', fr: 'Prise de Poids' },
        'cat.weight-gain.desc': { ar: 'خلطات طبيعية لزيادة وزن صحية', fr: 'Mélanges naturels pour une prise de poids saine' },
        'cat.detox': { ar: 'ديتوكس وتنقية', fr: 'Détox & Purification' },
        'cat.detox.desc': { ar: 'أعشاب ومشروبات للتنقية والتطهير', fr: 'Infusions détox et plantes purifiantes' },
        'cat.hair-skin': { ar: 'عناية بالشعر والبشرة', fr: 'Cheveux & Peau' },
        'cat.hair-skin.desc': { ar: 'زيوت وزبدة ومستخلصات طبيعية', fr: 'Huiles, beurres et extraits naturels' },
        'cat.wellness': { ar: 'العافية والعلاج', fr: 'Bien-être & Santé' },
        'cat.wellness.desc': { ar: 'علاجات عشبية ومكملات طبيعية', fr: 'Remèdes à base de plantes et compléments naturels' },

        // PRODUCTS
        'product.add': { ar: 'أضف للسلة', fr: 'Ajouter au panier' },
        'product.added': { ar: 'تمت الإضافة للسلة!', fr: 'Ajouté au panier !' },
        'product.removed': { ar: 'تمت الإزالة من السلة', fr: 'Retiré du panier' },
        'product.desc': { ar: 'وصف المنتج', fr: 'Description du produit' },
        'product.qty': { ar: 'الكمية', fr: 'Quantité' },
        'product.not.found': { ar: 'المنتج غير موجود', fr: 'Produit introuvable' },
        'products': { ar: 'منتجات', fr: 'produits' },
        'product.all': { ar: 'الكل', fr: 'Tout' },
        'sort.default': { ar: 'الافتراضي', fr: 'Par défaut' },
        'sort.price.asc': { ar: 'الأقل سعراً', fr: 'Prix : croissant' },
        'sort.price.desc': { ar: 'الأعلى سعراً', fr: 'Prix : décroissant' },
        'currency': { ar: 'دج', fr: 'DZD' },

        // CART
        'cart.title': { ar: 'سلة التسوق', fr: 'Panier' },
        'cart.empty': { ar: 'سلتك فارغة', fr: 'Votre panier est vide' },
        'cart.empty.text': { ar: 'لم تضف أي منتج بعد. ابدأ التسوق الآن!', fr: 'Vous n\'avez encore rien ajouté. Commencez vos achats !' },
        'cart.start': { ar: 'ابدأ التسوق', fr: 'Commencer les achats' },
        'cart.total': { ar: 'الإجمالي', fr: 'Total' },
        'cart.checkout': { ar: 'إتمام الشراء', fr: 'Commander' },
        'cart.items': { ar: 'المنتجات', fr: 'Articles' },
        'cart.shipping': { ar: 'التوصيل', fr: 'Livraison' },
        'cart.free': { ar: '500 دج', fr: '500 DZD' },

        // ORDERS
        'orders.title': { ar: 'طلباتي', fr: 'Mes Commandes' },
        'orders.empty': { ar: 'لا توجد طلبات بعد', fr: 'Aucune commande pour le moment' },
        'orders.empty.text': { ar: 'ستظهر طلباتك هنا بعد إتمام أول عملية شراء', fr: 'Vos commandes apparaîtront ici après votre premier achat' },
        'orders.pending': { ar: 'قيد الانتظار', fr: 'En attente' },
        'orders.confirmed': { ar: 'تم التأكيد', fr: 'Confirmée' },
        'orders.items': { ar: 'عناصر', fr: 'articles' },

        // CHECKOUT
        'checkout.title': { ar: 'إتمام الطلب', fr: 'Finaliser la commande' },
        'checkout.details': { ar: 'بياناتك', fr: 'Vos coordonnées' },
        'checkout.name': { ar: 'الاسم الكامل *', fr: 'Nom complet *' },
        'checkout.name.ph': { ar: 'أدخل اسمك الكامل', fr: 'Entrez votre nom complet' },
        'checkout.name.err': { ar: 'الرجاء إدخال اسمك', fr: 'Veuillez entrer votre nom' },
        'checkout.phone': { ar: 'رقم الهاتف *', fr: 'Numéro de téléphone *' },
        'checkout.phone.ph': { ar: 'مثال: 0555 123 456', fr: 'Ex : 0555 123 456' },
        'checkout.phone.err': { ar: 'الرجاء إدخال رقم هاتف صحيح', fr: 'Veuillez entrer un numéro de téléphone valide' },
        'checkout.wilaya': { ar: 'الولاية *', fr: 'Wilaya *' },
        'checkout.wilaya.ph': { ar: 'اختر ولايتك', fr: 'Sélectionnez votre wilaya' },
        'checkout.wilaya.err': { ar: 'الرجاء اختيار الولاية', fr: 'Veuillez sélectionner une wilaya' },
        'checkout.address': { ar: 'عنوان التوصيل *', fr: 'Adresse de livraison *' },
        'checkout.address.ph': { ar: 'البلدية، الحي، الشارع', fr: 'Commune, quartier, rue' },
        'checkout.address.err': { ar: 'الرجاء إدخال عنوان التوصيل', fr: 'Veuillez entrer votre adresse de livraison' },
        'checkout.notes': { ar: 'ملاحظات (اختياري)', fr: 'Notes (facultatif)' },
        'checkout.notes.ph': { ar: 'أي طلبات خاصة', fr: 'Demandes particulières' },
        'checkout.place': { ar: 'تأكيد الطلب', fr: 'Confirmer la commande' },
        'checkout.summary': { ar: 'ملخص الطلب', fr: 'Récapitulatif de la commande' },
        'checkout.subtotal': { ar: 'المجموع الفرعي', fr: 'Sous-total' },
        'checkout.delivery': { ar: 'التوصيل', fr: 'Livraison' },
        'checkout.delivery.price': { ar: 'سعر التوصيل', fr: 'Tarif de livraison' },
        'checkout.grand.total': { ar: 'الإجمالي الكلي', fr: 'Total général' },
        'checkout.success': { ar: 'تم تقديم الطلب بنجاح!', fr: 'Commande passée avec succès !' },
        'checkout.thanks': { ar: 'شكراً لك', fr: 'Merci' },
        'checkout.received': { ar: 'تم استلام طلبك وسنتواصل معك قريباً.', fr: 'Votre commande a bien été reçue. Nous vous contacterons bientôt.' },
        'checkout.orderid': { ar: 'رقم الطلب:', fr: 'N° de commande :' },
        'checkout.select.wilaya': { ar: 'اختر الولاية لمعرفة سعر التوصيل', fr: 'Choisissez la wilaya pour voir le tarif' },

        // ADMIN
        'admin.title': { ar: 'لوحة التحكم', fr: 'Tableau de bord Admin' },
        'admin.login': { ar: 'دخول لوحة التحكم', fr: 'Accès Administrateur' },
        'admin.login.ph': { ar: 'كلمة المرور', fr: 'Mot de passe' },
        'admin.login.btn': { ar: 'دخول', fr: 'Connexion' },
        'admin.login.err': { ar: 'كلمة مرور خاطئة', fr: 'Mot de passe incorrect' },
        'admin.logout': { ar: 'خروج', fr: 'Déconnexion' },
        'admin.products': { ar: 'المنتجات', fr: 'Produits' },
        'admin.orders': { ar: 'الطلبات', fr: 'Commandes' },
        'admin.delivery': { ar: 'التوصيل', fr: 'Livraison' },
        'admin.delivery.title': { ar: 'أسعار التوصيل', fr: 'Tarifs de livraison' },
        'admin.delivery.subtitle': { ar: 'تعديل أسعار التوصيل لجميع الولايات (دج)', fr: 'Modifier les tarifs de livraison pour toutes les wilayas (DZD)' },
        'admin.delivery.saved': { ar: 'تم حفظ أسعار التوصيل!', fr: 'Tarifs de livraison enregistrés !' },
        'admin.delivery.reset': { ar: 'إعادة الافتراضي', fr: 'Réinitialiser' },
        'admin.delivery.reset.confirm': { ar: 'هل تريد إعادة أسعار التوصيل إلى الافتراضية؟', fr: 'Réinitialiser les tarifs de livraison par défaut ?' },
        'admin.delivery.save.all': { ar: 'حفظ الكل', fr: 'Tout enregistrer' },
        'admin.add': { ar: 'إضافة منتج', fr: 'Ajouter un produit' },
        'admin.add.name': { ar: 'اسم المنتج', fr: 'Nom du produit' },
        'admin.add.name.ph': { ar: 'أدخل اسم المنتج', fr: 'Entrez le nom du produit' },
        'admin.add.price': { ar: 'السعر (دج)', fr: 'Prix (DZD)' },
        'admin.add.category': { ar: 'القسم', fr: 'Catégorie' },
        'admin.save': { ar: 'حفظ', fr: 'Enregistrer' },
        'admin.delete': { ar: 'حذف', fr: 'Supprimer' },
        'admin.updated': { ar: 'تم التحديث!', fr: 'Mis à jour !' },
        'admin.deleted': { ar: 'تم الحذف', fr: 'Supprimé' },
        'admin.added': { ar: 'تمت الإضافة!', fr: 'Ajouté !' },
        'admin.total.products': { ar: 'المنتجات', fr: 'Produits' },
        'admin.total.cats': { ar: 'الأقسام', fr: 'Catégories' },
        'admin.total.orders': { ar: 'الطلبات', fr: 'Commandes' },
        'admin.revenue': { ar: 'الإيرادات', fr: 'Revenus' },
        'admin.no.orders': { ar: 'لا توجد طلبات', fr: 'Aucune commande' },
        'admin.delete.confirm': { ar: 'هل تريد حذف هذا المنتج؟', fr: 'Supprimer ce produit ?' },
        'admin.images': { ar: 'صور المنتج', fr: 'Images du produit' },
        'admin.images.upload': { ar: 'رفع صورة', fr: 'Télécharger une image' },
        'admin.images.add': { ar: 'إضافة صورة', fr: 'Ajouter une photo' },
        'admin.images.camera': { ar: 'التقاط بالكاميرا', fr: 'Prendre une photo' },
        'admin.images.gallery': { ar: 'اختيار من المعرض', fr: 'Choisir dans la galerie' },
        'admin.images.max': { ar: 'الحد الأقصى 4 صور', fr: 'Max 4 images' },
        'admin.images.full': { ar: 'لا يمكن إضافة أكثر من 4 صور', fr: 'Maximum 4 images atteint' },
        'admin.images.uploading': { ar: 'جاري الرفع...', fr: 'Envoi en cours...' },
        'admin.images.uploaded': { ar: 'تم رفع الصورة!', fr: 'Image ajoutée !' },
        'admin.images.removed': { ar: 'تم حذف الصورة', fr: 'Image supprimée' },
        'admin.images.error': { ar: 'حدث خطأ أثناء رفع الصورة', fr: 'Erreur lors de l\'envoi de l\'image' },

        // CONFIRM DIALOG & UI LABELS
        'confirm.title': { ar: 'هل أنت متأكد؟', fr: 'Êtes-vous sûr ?' },
        'confirm.msg': { ar: 'لا يمكن التراجع عن هذا الإجراء.', fr: 'Cette action est irréversible.' },
        'confirm.cancel': { ar: 'إلغاء', fr: 'Annuler' },
        'confirm.ok': { ar: 'حذف', fr: 'Supprimer' },
        'search.label': { ar: 'بحث', fr: 'Rechercher' },
        'search.clear': { ar: 'مسح', fr: 'Effacer' },
        'lang.switch': { ar: 'تبديل اللغة', fr: 'Changer de langue' },
        'store.not.loaded': { ar: 'المتجر غير محمّل', fr: 'Boutique non chargée' },

        // FOOTER
        'footer.desc': {
            ar: 'مصدرك الموثوق للمنتجات الطبيعية الفاخرة في الجزائر.',
            fr: 'Votre source de confiance pour des produits naturels d\'exception en Algérie.'
        },
        'footer.rights': { ar: 'جميع الحقوق محفوظة', fr: 'Tous droits réservés' },

        // SEARCH
        'search.ph': { ar: 'ابحث عن منتج...', fr: 'Rechercher un produit...' },
        'search.no.results': { ar: 'لا توجد نتائج', fr: 'Aucun résultat trouvé' },

        // MISC
        'back': { ar: 'رجوع', fr: 'Retour' },
        'loading': { ar: 'جاري التحميل...', fr: 'Chargement...' },
    };

    // Product name translations
    const productNames = {
        'hs-001': { ar: 'مسحوق الكركم الذهبي', fr: 'Poudre de Curcuma Doré' },
        'hs-002': { ar: 'خيوط الزعفران الكشميري', fr: 'Pistils de Safran du Cachemire' },
        'hs-003': { ar: 'كمون عضوي مطحون', fr: 'Cumin Moulu Bio' },
        'hs-004': { ar: 'جذور الزنجبيل المجفف', fr: 'Racine de Gingembre Séchée' },
        'hs-005': { ar: 'أعواد القرفة السيلانية', fr: 'Bâtons de Cannelle de Ceylan' },
        'hp-001': { ar: 'عسل الجبل الطبيعي', fr: 'Miel de Montagne Brut' },
        'hp-002': { ar: 'عسل المانوكا UMF 15+', fr: 'Miel de Manuka UMF 15+' },
        'hp-003': { ar: 'كبسولات غذاء الملكات', fr: 'Capsules de Gelée Royale' },
        'hp-004': { ar: 'صبغة البروبوليس', fr: 'Teinture de Propolis' },
        'hp-005': { ar: 'شمع العسل الطبيعي', fr: 'Rayon de Miel Naturel' },
        'wg-001': { ar: 'خلطة التمر والمكسرات', fr: 'Mélange Énergétique Dattes & Noix' },
        'wg-002': { ar: 'خلطة الحلبة للتسمين', fr: 'Mélange Prise de Poids au Fenugrec' },
        'wg-003': { ar: 'خلطة البذور البروتينية', fr: 'Mélange de Graines Protéiné' },
        'wg-004': { ar: 'أشواغاندا لزيادة الوزن', fr: 'Ashwagandha Prise de Masse' },
        'dx-001': { ar: 'شاي الديتوكس الأخضر', fr: 'Thé Vert Détox' },
        'dx-002': { ar: 'كبسولات الفحم النشط', fr: 'Gélules de Charbon Actif' },
        'dx-003': { ar: 'خلطة تنقية الكبد', fr: 'Infusion Détox du Foie' },
        'dx-004': { ar: 'ألياف قشر السيليوم', fr: 'Fibres de Psyllium Blond' },
        'hc-001': { ar: 'زيت الأرغان المغربي', fr: 'Huile d\'Argan Pure' },
        'hc-002': { ar: 'زيت الحبة السوداء', fr: 'Huile de Nigelle (Graine Noire)' },
        'hc-003': { ar: 'زيت إكليل الجبل', fr: 'Huile Essentielle de Romarin' },
        'hc-004': { ar: 'جل الصبار العضوي', fr: 'Gel d\'Aloe Vera Bio' },
        'hc-005': { ar: 'زبدة الشيا الخام', fr: 'Beurre de Karité Brut' },
        'wl-001': { ar: 'كبسولات زيت حبة البركة', fr: 'Capsules d\'Huile de Nigelle' },
        'wl-002': { ar: 'شاي تقوية المناعة', fr: 'Tisane Immunité' },
        'wl-003': { ar: 'بابونج مهدئ للنوم', fr: 'Infusion Camomille Sommeil' },
        'wl-004': { ar: 'مسحوق المورينجا', fr: 'Poudre de Feuilles de Moringa' },
        'wl-005': { ar: 'شراب الخمان الأسود', fr: 'Sirop de Sureau Noir' },
    };

    const productDescs = {
        'hs-001': {
            ar: 'كركم عضوي فاخر غني بالكركمين. مضاد للالتهابات وسوبر فود طبيعي.',
            fr: 'Curcuma bio premium à haute teneur en curcumine. Anti-inflammatoire et super-aliment naturel.'
        },
        'hs-002': {
            ar: 'خيوط زعفران نقية مقطوفة يدوياً. رائحة غنية ولون زاهي.',
            fr: 'Pistils de safran pur cueillis à la main. Arôme riche et couleur intense.'
        },
        'hs-003': {
            ar: 'كمون مطحون طازج بنكهة دافئة وترابية. أساسي في الطبخ.',
            fr: 'Cumin fraîchement moulu aux notes chaudes et terreuses. Indispensable en cuisine.'
        },
        'hs-004': {
            ar: 'جذور زنجبيل مجففة بالشمس، مثالية للشاي والعلاجات.',
            fr: 'Racine de gingembre séchée au soleil, idéale pour les infusions et remèdes.'
        },
        'hs-005': {
            ar: 'أعواد قرفة سيلانية حقيقية بنكهة حلوة ورائحة عطرة.',
            fr: 'Véritable cannelle de Ceylan au goût doux et au parfum délicat.'
        },
        'hp-001': {
            ar: 'عسل خام غير معالج من أزهار الجبال. غني بالإنزيمات ومضادات الأكسدة.',
            fr: 'Miel brut non traité de fleurs de montagne. Riche en enzymes et antioxydants.'
        },
        'hp-002': {
            ar: 'عسل مانوكا نيوزيلندي أصلي معتمد بخصائص مضادة للبكتيريا.',
            fr: 'Authentique miel de Manuka de Nouvelle-Zélande certifié UMF 15+.'
        },
        'hp-003': {
            ar: 'مكملات غذاء ملكات النحل للطاقة والمناعة وصحة البشرة.',
            fr: 'Compléments de gelée royale pour l\'énergie, l\'immunité et l\'éclat de la peau.'
        },
        'hp-004': {
            ar: 'مستخلص العكبر الطبيعي. معزز قوي للمناعة ومهدئ للحلق.',
            fr: 'Extrait naturel de propolis. Puissant stimulant immunitaire et apaisant pour la gorge.'
        },
        'hp-005': {
            ar: 'شمع عسل طبيعي مباشرة من الخلية. عسل محكم الإغلاق بالشمع.',
            fr: 'Rayon de miel naturel tout droit sorti de la ruche.'
        },
        'wg-001': {
            ar: 'خلطة غنية بالسعرات من التمر واللوز والكاجو والعسل لزيادة وزن صحية.',
            fr: 'Mélange riche en calories de dattes, amandes, noix de cajou et miel pour une prise de poids saine.'
        },
        'wg-002': {
            ar: 'خلطة تقليدية بالحلبة لتحفيز الشهية ودعم نمو العضلات.',
            fr: 'Préparation traditionnelle au fenugrec pour stimuler l\'appétit et soutenir la masse musculaire.'
        },
        'wg-003': {
            ar: 'بذور اليقطين وعباد الشمس والقنب مجتمعة لبروتين نباتي.',
            fr: 'Graines de courge, tournesol et chanvre réunies pour un apport protéiné végétal.'
        },
        'wg-004': {
            ar: 'مسحوق جذور الأشواغاندا مع الماكا لبناء كتلة طبيعية.',
            fr: 'Poudre de racine d\'ashwagandha avec maca pour une prise de masse naturelle.'
        },
        'dx-001': {
            ar: 'شاي أخضر عضوي بالهندباء والحرشف والليمون. دعم يومي للكبد.',
            fr: 'Thé vert bio au pissenlit, chardon-marie et citron. Soutien quotidien du foie.'
        },
        'dx-002': {
            ar: 'فحم نشط غذائي للتنقية الهضمية وإزالة السموم.',
            fr: 'Charbon actif de qualité alimentaire pour la purification digestive et la détox.'
        },
        'dx-003': {
            ar: 'خلطة خرشوف وكركم وأرقطيون لتنقية الكبد بلطف.',
            fr: 'Mélange d\'artichaut, curcuma et bardane pour purifier le foie en douceur.'
        },
        'dx-004': {
            ar: 'ألياف قابلة للذوبان لتنظيف القولون وانتظام الهضم.',
            fr: 'Fibres solubles naturelles pour le nettoyage du côlon et le confort digestif.'
        },
        'hc-001': {
            ar: 'زيت أرغان مغربي معصور على البارد لترطيب عميق للشعر والبشرة.',
            fr: 'Huile d\'argan marocaine pressée à froid pour hydrater en profondeur cheveux et peau.'
        },
        'hc-002': {
            ar: 'زيت حبة البركة لنمو الشعر والتحكم بحب الشباب وتجديد البشرة.',
            fr: 'Huile de nigelle pour la pousse des cheveux, le contrôle des imperfections et le soin de la peau.'
        },
        'hc-003': {
            ar: 'يحفز نمو الشعر والدورة الدموية في فروة الرأس. زيت عطري نقي ١٠٠٪.',
            fr: 'Stimule la pousse des cheveux et la circulation du cuir chevelu. Huile essentielle 100% pure.'
        },
        'hc-004': {
            ar: 'جل صبار عضوي نقي لتهدئة البشرة والترطيب والعناية بالشعر.',
            fr: 'Gel d\'aloe vera bio pur pour apaiser, hydrater la peau et soigner les cheveux.'
        },
        'hc-005': {
            ar: 'زبدة شيا غرب أفريقية غير مكررة. مرطب غني للبشرة والشعر.',
            fr: 'Beurre de karité brut non raffiné d\'Afrique de l\'Ouest. Hydratant intense peau et cheveux.'
        },
        'wl-001': {
            ar: 'كبسولات زيت حبة البركة لدعم المناعة والعافية العامة.',
            fr: 'Gélules d\'huile de nigelle pour soutenir l\'immunité et le bien-être général.'
        },
        'wl-002': {
            ar: 'خلطة شاي إشنسا والبلسان والزنجبيل لدفاع مناعي يومي.',
            fr: 'Mélange d\'échinacée, sureau et gingembre pour une défense immunitaire quotidienne.'
        },
        'wl-003': {
            ar: 'خلطة بابونج ولافندر المهدئة لنوم أفضل واسترخاء.',
            fr: 'Mélange apaisant de camomille et lavande pour un meilleur sommeil et la détente.'
        },
        'wl-004': {
            ar: 'مسحوق المورينجا الغني بالمغذيات للطاقة والحيوية.',
            fr: 'Poudre de moringa riche en nutriments pour l\'énergie et la vitalité.'
        },
        'wl-005': {
            ar: 'شراب الخمان المركز بالعسل للوقاية من نزلات البرد والإنفلونزا.',
            fr: 'Sirop concentré de sureau au miel pour prévenir les coups de froid et la grippe.'
        },
    };

    function t(key) {
        const entry = translations[key];
        if (!entry) return key;
        return entry[_currentLang] || entry['ar'] || key;
    }

    function productName(id) {
        const entry = productNames[id];
        if (!entry) return id;
        return entry[_currentLang] || entry['ar'] || id;
    }

    function productDesc(id) {
        const entry = productDescs[id];
        if (!entry) return '';
        return entry[_currentLang] || entry['ar'] || '';
    }

    function formatPrice(price) {
        const num = Number(price) || 0;
        return _currentLang === 'ar'
            ? `${num.toLocaleString('ar-DZ')} دج`
            : `${num.toLocaleString('fr-FR')} DZD`;
    }

    function lang() { return _currentLang; }

    function isRTL() { return _currentLang === 'ar'; }

    function _applyDocumentTranslations() {
        document.documentElement.lang = _currentLang;
        document.documentElement.dir = _currentLang === 'ar' ? 'rtl' : 'ltr';

        document.title = t('site.title');
        const descMeta = document.querySelector('meta[name="description"]');
        if (descMeta) descMeta.setAttribute('content', t('site.meta.desc'));

        const bottomNav = document.getElementById('bottom-nav');
        if (bottomNav) bottomNav.setAttribute('aria-label', t('nav.aria'));

        const confirmTitle = document.getElementById('confirm-dialog-title');
        if (confirmTitle) confirmTitle.textContent = t('confirm.title');
        const confirmCancel = document.getElementById('confirm-cancel');
        if (confirmCancel) confirmCancel.textContent = t('confirm.cancel');
        const confirmOk = document.getElementById('confirm-ok');
        if (confirmOk) confirmOk.textContent = t('confirm.ok');
    }

    function setLang(langCode) {
        _currentLang = _normalizeLang(langCode);
        localStorage.setItem(STORAGE_KEY, _currentLang);
        _applyDocumentTranslations();
        window.dispatchEvent(new CustomEvent('lang-changed'));
    }

    function init() {
        _currentLang = _normalizeLang(localStorage.getItem(STORAGE_KEY));
        localStorage.setItem(STORAGE_KEY, _currentLang);
        _applyDocumentTranslations();
    }

    // Initialize immediately
    init();

    return { t, lang, isRTL, setLang, init, formatPrice, productName, productDesc };
})();
