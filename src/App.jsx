import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {

  const users = [
    {
      
      intro: '',
      img:'https://im.rediff.com/movies/2011/jul/11slide1.jpg',
      color:'royalblue',
      tag: 'half blood'
    },
    {
      
      color:'lightseagreen',
      img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSn9G5jBk65d5rroDDatHsYA3Qnd-XV0-jTWA&s',
      intro: '',
      tag: 'pure blood'
    },
    {
      
      color:'orange',
      img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKn4IFRaC1Cczm5TxFNfkLw2BPgYrSBaFjNw&s',
      intro: '',
      tag: 'mudblood'
    },
    {
      img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuo9ViwuJGssiuck19bco8ATCTv-19Z2yCuA&s',
      color:'pink',
      intro: '',
      tag: 'Underwear'
    },
    {
      img:'https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro:'',
      color:'black',
      tag:'Average'
    }
  ]
  return (
    <div>
      <Section1 users={users} />
      <Section2 />
    </div>
  )
}

export default App