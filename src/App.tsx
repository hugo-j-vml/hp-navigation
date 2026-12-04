import { Header } from './components/Header/Header'
import { placeholder } from './fixtures/placeholder'

export default function App() {
  return (
    <>
      <Header {...placeholder} />
      <main className="demo-page">
        <h1>Navigation prototype</h1>
        <p>Placeholder page. The real header design is coming from Figma.</p>
      </main>
    </>
  )
}
