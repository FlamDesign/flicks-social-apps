// Branch map for Aajichi Gosht. Each clip ends on a held loop (hold, seconds) that carries a choice or the end card.
window.FLICK_CLIPS = {
  C0:  {src: 'clips/C0.mp4',  poster: 'clips/C0.jpg',  hold: 1.5, choice: 'c1', subs: [
        [3.55, 5.05, 'आजी… हा कोण?', 'Aaji… who is this?'],
        [6.50, 8.00, 'मी नाही म्हणणार होते.', 'I was going to say no.']]},
  C1a: {src: 'clips/C1a.mp4', poster: 'clips/C1a.jpg', hold: 0.8, choice: 'c2', subs: [
        [3.55, 4.40, 'घे.', 'Have some.'],
        [6.30, 9.15, 'सई, हा बघ! इंजिनियर आहे, पुण्याचा.', 'Saee, look at this one! An engineer, from Pune.']]},
  C1b: {src: 'clips/C1b.mp4', poster: 'clips/C1b.jpg', hold: 1.0, choice: 'c2', subs: [
        [0.70, 3.40, 'उद्या संध्याकाळी… पुलावर.', 'Tomorrow evening… at the bridge.'],
        [6.55, 9.15, 'सई, हा बघ! इंजिनियर आहे, पुण्याचा.', 'Saee, look at this one! An engineer, from Pune.']]},
  C1c: {src: 'clips/C1c.mp4', poster: 'clips/C1c.jpg', hold: 1.0, choice: 'c2', subs: [
        [0.95, 2.90, 'बाबा… मला तो आवडतो.', 'Baba… I like him.'],
        [4.95, 6.10, 'घरी बोलव त्याला.', 'Invite him home.'],
        [6.80, 8.90, 'सई, हा बघ! इंजिनियर आहे, पुण्याचा.', 'Saee, look at this one! An engineer, from Pune.']]},
  E_a: {src: 'clips/E_a.mp4', poster: 'clips/E_a.jpg', hold: 1.6, end: true, endAt: 7.50, subs: []},
  E_b: {src: 'clips/E_b.mp4', poster: 'clips/E_b.jpg', hold: 1.6, end: true, endAt: 7.50, subs: [
        [1.80, 3.00, 'हा नको…', 'Not this one…'],
        [4.60, 5.40, 'हा बघ.', 'Look at this one.']]}
};
window.FLICK_CHOICES = {
  c1: {q: 'कुसुम काय करेल?', qe: 'What will Kusum do?', opts: [
        {mr: 'सिनेमाला जा', en: 'Go to the cinema', to: 'C1a'},
        {mr: 'पत्र लिही', en: 'Write a letter', to: 'C1b'},
        {mr: 'बाबांना सांग', en: 'Tell Baba', to: 'C1c'}]},
  c2: {q: 'आता तुझी पाळी, सई.', qe: 'Your turn now, Saee.', opts: [
        {mr: 'स्वतः निवड', en: 'Choose for yourself', to: 'E_a'},
        {mr: 'आजीसोबत', en: 'Go with Aaji', to: 'E_b'}]}
};
