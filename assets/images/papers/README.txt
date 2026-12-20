Publication illustrations — December 21, 2026

The twelve thumbnail links come from _data/research.yml. Five are SVG
concept diagrams, one is a replotted SVG result, three are WebP concept
illustrations, two are paper frameworks, and one is a theorem excerpt.

Paper excerpt:
spectral-theorem.png
  Theorem 1 (InfoNCE Loss Bounds), arXiv:2405.19600v2, PDF page 5.
  https://arxiv.org/pdf/2405.19600v2#page=5
  Render the PDF rectangle (103,421)–(509,584) pt measured from the top left
  at 4 pixels/point. No text or math is retyped.

Replotted result:
distributional-layouts.svg
  Zhao et al., Graph Learning with Distributional Edge Layouts, Section 4.5,
  Figure 2 (first column of density plots), arXiv:2402.16402v1, page 6.
  https://arxiv.org/pdf/2402.16402v1#page=6
  Bicyclopentyl (two five-cycles with a bridge) and decalin (two six-cycles
  with a shared edge) reuse the cut-structure example from vision-power.svg.
  The input diagrams highlight the cut structure for the reader; colors are
  not initial features for 1-WL. Spring drawings use the paper's layout
  coordinates. Both KDE traces come from the vector paths in Figure 2, not
  a rerun or generated samples. Map each panel's ticks back to graph total
  weight (GTW, Eq. 13) and density before overlaying them. SVG coordinates
  are x = 348 + 700 * (GTW - 0.32), y = 306 - 10.65 * density. The labeled
  modes (0.39, 0.52) are specific to those two 50-layout samples.

SVG examples:
vision-power.svg
  Motivating examples, not experimental results from GraphAbstract.
  Left: C6 vs. two disjoint triangles, indistinguishable by 1-WL from
  identical initial node labels. Center: the bridge and two cut vertices in
  Zhang et al., ICLR 2023, Fig. 2(d), redrawn with explanatory highlights.
  https://arxiv.org/pdf/2301.09505#page=5
  Right: two independent cycles in each graph, arranged separately or
  sharing a path. Inspired by the Necklaces task from Horn et al., TOGL,
  ICLR 2022, Fig. 1(b). https://arxiv.org/pdf/2102.07835#page=2
  The latter two examples are also discussed on slide 11 of the local
  Oral-Xinjian-Zhao presentation. Colors are annotations, not node inputs.
vision-graphs-survey.svg
  A chemist identifies the carboxyl group in benzoic acid. A social scientist
  identifies the single tie linking two communities. Rust marks both cues.
adversarial-curriculum.svg
  Adapted from Fig. 2 of https://arxiv.org/pdf/2402.10468#page=4.
  The connected positive mirror pair c–d retains a–b. The negative mirror
  pair e–f is not connected, so the dashed a–b is absent. The lower panels
  illustrate the pacing schedule (Eq. 22) and hard loss window (Eq. 29),
  not observed training data. The paper also describes a soft ACL variant.
embedding-survey.svg
  Illustrative shopping example for the survey's three input formats.
  A views a backpack, bottle, then tent. B views a backpack, tent and lamp.
  C views a bottle and boot. The A–lamp link is a recommendation, not an
  observed interaction. The amber question mark and dashed edge encode this.
graphomni.svg
  One undirected graph in three formats. The two shortest paths from B to D
  go through A and C respectively.

Local framework figures (rasterized without content changes):
latent-jepa-v1.webp
  figure_local/Latent_JEPA_main_figure_editable (1).pdf, page 1
molemb-v1.webp
  figure_local/demo_framework (1).pdf, page 1

The three WebP concept figures were generated with the built-in image_gen
tool. Prompts are in overview-prompts.json, keyed by WebP filename without
the extension. Earlier drafts are also listed.
In the original generation-prompts.json, del and survey correspond to
distributional-layouts and vision-graphs-survey.

Concept references (paper abstracts / existing homepage contribution text):
distributional-layouts: https://arxiv.org/html/2402.16402
vision-graphs-survey: https://arxiv.org/html/2609.03816
vision-power: https://arxiv.org/html/2510.24788
adversarial-curriculum: https://arxiv.org/html/2402.10468
embedding-survey: https://arxiv.org/html/2310.18608
graphomni: https://openreview.net/pdf?id=dc8Kf2g0KC
spectral-augmentation: https://arxiv.org/abs/2405.19600
protein-negative-mining: https://arxiv.org/html/2405.17902
forge-manufacturing: https://arxiv.org/html/2604.07413
persistent-homology-pooling: https://arxiv.org/html/2402.16346

The original user PDFs are preserved in figure_local and are not required
to publish this layout.
Each thumbnail uses contain, not cover, and links to its full-size asset.
Adding a future figure requires image, image_alt, image_kind, image_width,
and image_height in _data/research.yml (dimensions default to 1536 x 1024).
