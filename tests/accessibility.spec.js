const {test,expect}=require('@playwright/test');
const {AxeBuilder}=require('@axe-core/playwright');
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
for(const route of ['./','onderzoek.html','presentatie.html','rondleiding.html','over.html','404.html']){
 test(`automated accessibility rules: ${route}`,async({page,browserName})=>{
  await page.goto(route);
  // Wait for visible fonts/layout; no app policy or CSP is disabled for this audit.
  await page.evaluate(()=>document.fonts.ready);
  const result=await new AxeBuilder({page}).withTags(tags).analyze();
  const reduce=items=>items.map(item=>({id:item.id,impact:item.impact,targets:item.nodes.map(node=>node.target)}));
  const summary={surface:'public',browser:browserName,route,engine:result.testEngine,tags,
   passedRules:result.passes.length,violations:reduce(result.violations),needsReview:reduce(result.incomplete)};
  console.log('AEGIS_A11Y '+JSON.stringify(summary));
  expect(summary.violations).toEqual([]);
 });
}
