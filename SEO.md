# SEO Review and Content Plan

## Scope

SEO changes in this phase cover crawlable metadata and structured data for the existing statically rendered pages. The canonical production origin configured in the site is `https://lablo.vercel.app`. Search volume, ranking, traffic and Lighthouse scores have not been measured and are not claimed here.

## Page and content review

Every published page has a single visible H1. Experiment pages include a problem statement, example input, expected output, pseudocode where supplied, source code, a walkthrough, complexity, common mistakes and viva questions. The current data model does not contain a dedicated aim, apparatus, numbered procedure or results/conclusion field. The worked example and walkthrough serve as partial procedure/results material, but should not be described as a full lab record. No experiment has been identified as a duplicate based on the current titles and summaries.

| Page group                                         | Current coverage                                                                  | SEO/content gap                                                                                                    |
| -------------------------------------------------- | --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Artificial Intelligence subject                    | Overview and links to 12 experiment pages                                         | Add syllabus alignment only after the applicable syllabus is provided.                                             |
| Tic-tac-toe agent                                  | Problem, input/output, pseudocode/code, explanation, state tree, mistakes, viva   | Add an explicit aim and a concise test/result note when verified against a run.                                    |
| Vacuum cleaner agent                               | Problem, input/output, pseudocode/code, explanation, mistakes, viva               | Add a state/action table and an explicit test/result note if useful to the lab record.                             |
| 8-puzzle DFS                                       | Problem, input/output, pseudocode/code, explanation, state tree, mistakes, viva   | State the exact graph-search assumptions (visited-state handling and depth/termination behavior) in the procedure. |
| 8-puzzle iterative deepening                       | Problem, input/output, pseudocode/code, explanation, state tree, mistakes, viva   | Clarify the depth limit and repeated-work tradeoff in the procedure.                                               |
| 8-puzzle A*                                        | Problem, input/output, pseudocode/code, explanation, state tree, mistakes, viva   | Document the chosen heuristic and its assumptions beside the example.                                              |
| 4-Queens hill climbing                             | Problem, input/output, pseudocode/code, explanation, state tree, mistakes, viva   | State the evaluation/cost convention and local-minimum behavior in the procedure.                                  |
| 4-Queens simulated annealing                       | Problem, input/output, pseudocode/code, explanation, state tree, mistakes, viva   | Define the energy convention, temperature schedule and stopping condition beside the example.                      |
| Propositional entailment                           | Problem, input/output, pseudocode/code, explanation, truth tables, mistakes, viva | Add a small worked entailment trace, with the truth-table output convention stated.                                |
| First-order unification                            | Problem, input/output, pseudocode/code, explanation, mistakes, viva               | Add a worked substitution trace and document any occurs-check assumptions.                                         |
| Forward chaining                                   | Problem, input/output, pseudocode/code, explanation, mistakes, viva               | Make the rule/fact notation and the exact inferred-goal result explicit in the experiment record.                  |
| First-order resolution                             | Problem, input/output, pseudocode/code, explanation, mistakes, viva               | Add a compact clause-conversion trace and clarify variable-renaming assumptions.                                   |
| Alpha-beta pruning                                 | Problem, input/output, pseudocode/code, explanation, state tree, mistakes, viva   | State the leaf-evaluation convention and show why each displayed branch is pruned.                                 |
| Bio-inspired Systems and Object Oriented Modelling | Subject summaries and “in development” status                                     | No experiments are published yet; avoid indexing placeholder experiment pages.                                     |

There is no apparatus field because the current pages describe software practicals and the source content does not specify required hardware or tools beyond the displayed programming language. Add an apparatus/software prerequisites section only when those requirements are confirmed.

## Target queries

These are editorial targets, not claims about search volume or ranking:

1. artificial intelligence lab programs for engineering
2. AI lab programs with output
3. artificial intelligence practical viva questions
4. tic tac toe agent Python lab program
5. tic tac toe AI practical with state space tree
6. vacuum cleaner problem AI lab program
7. two room vacuum cleaner agent Python code
8. 8 puzzle depth first search lab program
9. iterative deepening search 8 puzzle practical
10. A star search algorithm lab program with f(n) g(n) h(n)
11. hill climbing 4 queens Python lab program
12. simulated annealing 4 queens practical with output
13. propositional logic truth table program AI lab
14. truth table entailment algorithm pseudocode
15. first order logic unification algorithm with substitution
16. unification algorithm viva questions
17. forward chaining algorithm AI lab program
18. forward chaining crime knowledge base example
19. first order logic resolution algorithm example
20. alpha beta pruning game tree with pruned leaves

## Content plan

1. Complete each software experiment with a verified run, explicit aim, numbered procedure and a short results statement. Add these as fields in the experiment data so every page remains consistent.
2. Review the 12 AI examples against the current course outline supplied by the owner; cite the course/source document and identify any scope mismatch.
3. Add a linked AI practical index grouped by search, local search, logic and game-tree methods. Keep the existing subject design and experiment order unless syllabus evidence supports a change.
4. Publish Bio-inspired Systems and Object Oriented Modelling experiments only when reviewed material is ready; keep their current in-development state meanwhile.
5. After deployment on the final custom domain, verify canonical URLs, sitemap discovery, social previews and structured data in search-engine tools.

## Deployment dependencies

The app emits canonical URLs and the sitemap at `https://lablo.vercel.app`. If the production domain changes, update `SITE_URL` in `src/lib/seo.ts`. HTTPS is served by Vercel for configured domains. A `www` hostname can redirect only after that hostname is added to the Vercel project and DNS; configure its canonical redirect in the Vercel Domains settings. The app also has a host-based redirect for `www.lablo.vercel.app`. Next.js uses the non-trailing-slash form for generated canonical paths.
