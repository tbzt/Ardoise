#!/usr/bin/env python3
"""Dessine les PNG de l'icône à partir de la même géométrie que
icones/ardoise.svg — l'engagement au centre de la glace.

Ce n'est PAS une étape de construction : les PNG sont versionnés, et
l'appli se sert telle quelle. Ce script existe pour que l'icône reste
reproductible le jour où elle change, au lieu d'être un binaire dont
plus personne ne sait d'où il sort. Il n'est lancé qu'à la main :

    python3 icones/dessiner.py

Deux dessins, parce que les deux usages ne découpent pas pareil :

  — « any » porte la bande (le rectangle arrondi sombre), qui donne à
    l'icône un bord sur un fond d'écran clair. C'est aussi celui d'iOS.
  — « maskable » n'a pas de bande : Android recadre l'icône dans la
    forme du système et n'en garantit que le cercle central à 80 %.
    Une bande dessinée au ras du bord y serait rognée de travers.
"""

from PIL import Image, ImageDraw

GLACE = "#f6fafc"
BANDE = "#3a4a58"
ROUGE = "#d23c3c"
BLEU = "#2b62c4"
PALET = "#18232e"

SUR = 4  # suréchantillonnage, puis réduction : les bords sont lissés


def dessiner(taille, avec_bande):
    n = taille * SUR
    u = n / 1024  # l'unité du SVG
    im = Image.new("RGB", (n, n), GLACE)
    d = ImageDraw.Draw(im)

    d.rectangle([479 * u, 0, 545 * u, n], fill=ROUGE)  # la ligne centrale

    c, r = 512 * u, 353 * u
    d.ellipse([c - r, c - r, c + r, c + r], outline=BLEU, width=round(34 * u))

    r = 170 * u
    d.ellipse([c - r, c - r, c + r, c + r], fill=PALET)  # le palet

    if avec_bande:
        d.rounded_rectangle(
            [18 * u, 18 * u, 1006 * u, 1006 * u],
            radius=205 * u, outline=BANDE, width=round(46 * u),
        )

    return im.resize((taille, taille), Image.LANCZOS)


if __name__ == "__main__":
    for taille in (180, 192, 512):
        dessiner(taille, True).save(f"icones/ardoise-{taille}.png")
        print(f"icones/ardoise-{taille}.png")
    dessiner(512, False).save("icones/ardoise-maskable-512.png")
    print("icones/ardoise-maskable-512.png")
