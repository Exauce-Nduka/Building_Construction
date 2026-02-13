#!/usr/bin/env python3
"""
Générateur de pages pour BUILDING CONSTRUCTION ONE
Exécutez: python create_pages.py
"""

import os

# Structure commune pour toutes les pages
BASE_HTML = '''<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title} | BUILDING CONSTRUCTION ONE Sarlu</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="../css/style.css">
    <link rel="icon" href="../images/logo/favicon.ico">
</head>
<body>
    <header class="site-header">
        <div class="container header-container">
            <a href="../index.html" class="logo">
                <img src="../images/logo/logo.png" alt="Logo" width="180">
            </a>
            <nav class="main-nav">
                <ul>
                    <li><a href="../index.html">Accueil</a></li>
                    <li><a href="about.html">{about_active}</a></li>
                    <li><a href="services.html">{services_active}</a></li>
                    <li><a href="gallery.html">{gallery_active}</a></li>
                    <li><a href="contact.html">{contact_active}</a></li>
                </ul>
            </nav>
            <button class="menu-toggle" aria-label="Ouvrir le menu">
                <i class="fas fa-bars"></i>
            </button>
        </div>
    </header>

    <main class="page-content">
        <section class="section page-header">
            <div class="container">
                <h1>{page_title}</h1>
                <p>{page_subtitle}</p>
            </div>
        </section>

        <section class="section page-main">
            <div class="container">
                {content}
            </div>
        </section>
    </main>

    <!-- Footer sera ajouté manuellement depuis index.html -->
    <footer class="site-footer">
        <div class="container">
            <p>© {year} BUILDING CONSTRUCTION ONE Sarlu. Page: {page_name}</p>
            <p><em>À compléter avec le footer complet de index.html</em></p>
        </div>
    </footer>

    <script src="../js/main.js"></script>
</body>
</html>'''

# Configuration des pages
PAGES = {
    'about': {
        'title': 'À Propos de Nous',
        'subtitle': 'Découvrez notre histoire, notre mission et notre équipe.',
        'content': '<h2>Notre Histoire</h2><p>Fondée en 2006 à Kinshasa...</p>'
    },
    'services': {
        'title': 'Nos Services',
        'subtitle': 'Un large éventail de services de construction professionnels.',
        'content': '<h2>Construction Résidentielle</h2><p>Maisons, villas, immeubles...</p>'
    },
    'gallery': {
        'title': 'Nos Réalisations',
        'subtitle': 'Galerie de nos projets de construction à Kinshasa.',
        'content': '<h2>Projets Récents</h2><div class="gallery-grid">À compléter avec des images</div>'
    },
    'contact': {
        'title': 'Contact & Devis',
        'subtitle': 'Contactez-nous pour un devis gratuit personnalisé.',
        'content': '''
            <h2>Demandez un Devis</h2>
            <form id="contact-form" class="contact-form">
                <input type="text" name="name" placeholder="Votre nom" required>
                <input type="email" name="email" placeholder="Votre email" required>
                <input type="tel" name="phone" placeholder="Votre téléphone">
                <textarea name="message" placeholder="Description de votre projet" rows="5" required></textarea>
                <button type="submit" class="btn btn-primary">Envoyer la demande</button>
            </form>
        '''
    }
}

def create_page(page_name, data):
    """Crée une page HTML avec la structure appropriée"""
    active_markers = {
        'about_active': 'class="active"' if page_name == 'about' else '',
        'services_active': 'class="active"' if page_name == 'services' else '',
        'gallery_active': 'class="active"' if page_name == 'gallery' else '',
        'contact_active': 'class="active"' if page_name == 'contact' else ''
    }
    
    html_content = BASE_HTML.format(
        title=data['title'],
        page_title=data['title'],
        page_subtitle=data['subtitle'],
        content=data['content'],
        page_name=page_name.capitalize(),
        year=2024,
        **active_markers
    )
    
    filepath = os.path.join('pages', f'{page_name}.html')
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(html_content)
    print(f"✅ {filepath} créé avec succès!")

def main():
    # Créer le dossier pages s'il n'existe pas
    os.makedirs('pages', exist_ok=True)
    
    print("🚀 Création des pages pour le site web...")
    for page_name, page_data in PAGES.items():
        create_page(page_name, page_data)
    
    print("\n📋 Étapes suivantes:")
    print("1. Copiez le FOOTER complet depuis index.html vers chaque page")
    print("2. Ajoutez le contenu spécifique à chaque page")
    print("3. Pour la galerie, ajoutez des images dans images/projects/")

if __name__ == '__main__':
    main()