const metrics = ['Retrieval mAP', 'NCM accuracy', 'Clustering accuracy', '1-shot accuracy', '2-shot accuracy', '4-shot accuracy', '16-shot accuracy'];
const scores = {
  'ViT-B/16': [[44.84,60.85],[77.45,81.19],[53.96,62.94],[45.18,61.49],[57.57,69.64],[65.90,75.01],[74.82,80.29]],
  'ViT-B/32': [[40.30,54.82],[73.17,77.02],[49.64,59.11],[41.08,55.59],[52.26,63.96],[61.08,70.29],[70.33,75.98]],
  'RN50': [[35.57,49.96],[69.96,74.58],[44.73,55.95],[36.85,51.21],[47.68,60.25],[56.34,66.72],[66.44,73.48]]
};
const buttons = document.querySelectorAll('.controls button');
function showResults(active) {
  buttons.forEach(button => button.setAttribute('aria-pressed', button === active));
  const backbone = active.textContent;
  document.querySelector('caption').textContent = backbone + ' · Ten-dataset macro-averages (%)';
  document.querySelector('tbody').innerHTML = scores[backbone].map(([raw, refined], i) =>
    `<tr><th scope="row">${metrics[i]}</th><td>${raw.toFixed(2)}</td><td>${refined.toFixed(2)}</td><td>+${(refined-raw).toFixed(2)}</td></tr>`
  ).join('');
}
buttons.forEach(button => button.onclick = () => showResults(button));
showResults(buttons[0]);
