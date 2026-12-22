export const paperContent = {
  title: 'Continuous Spoken Dialogue Language Models',
  paperInfo: '',
  author: (
    <div style={{ padding: '0 18px', lineHeight: 1.6 }}>
      <div style={{ fontSize: 'clamp(17px, 2.2vw, 22px)', maxWidth: '730px', margin: '0 auto', textWrap: 'balance' }}>
        {[
          ['Jaekwon Im', '1*'], ['Desh Raj', '2'], ['Edresson Casanova', '2'], ['Rajarshi Roy', '2'],
          ['Zhehuai Chen', '2'], ['Yu-Chiang Frank Wang', '2'], ['Szu-Wei Fu', '2'], ['Sung-Feng Huang', '2'],
        ].map(([name, affiliation], index) => (
          <span key={name} style={{ display: 'inline-block', whiteSpace: 'nowrap', margin: '0 0.32em' }}>
            {name}<sup style={{ fontSize: '0.62em' }}>{affiliation}</sup>{index < 7 && ','}
          </span>
        ))}
      </div>
      <div style={{ fontSize: '18px', marginTop: '8px' }}>
        <sup>1</sup>KAIST &emsp; <sup>2</sup>NVIDIA
      </div>
      <div style={{ fontSize: '15px', color: '#50565e', marginTop: '4px' }}>
        * Work done during an internship at NVIDIA.
      </div>
    </div>
  ),
  abstract: '',
  reference: [] as string[],
  paperLink: '',
  codeLink: '',
}
