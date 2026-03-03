type Users = {
  id: number,
  nom: string,
  message: string,
  dateT: string,
}


import { useEffect, useState } from 'react'
import { Button } from './components/ui/button'
import { Field, FieldGroup, FieldSet } from './components/ui/field'
import { Textarea } from './components/ui/textarea'
import { Input } from './components/ui/input'
import { ArchiveX, MessageCircle, Timer, User2 } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert'

function App() {
  const [input, setInput] = useState<string>("")
  const [textarea, setTextarea] = useState<string>("")
  const savedUser = localStorage.getItem("Users")
  const initialUser = savedUser ? JSON.parse(savedUser) : []
  const [users, setUsers] = useState<Users[]>(initialUser)

  useEffect(() => {
    localStorage.setItem("Users", JSON.stringify(users))
  }, [users])

  const addTodo = () => {

    if (!input.trim() && !textarea.trim()) {
      return
    }


    const newUser: Users = {
      id: Math.random() * 1000,
      nom: input,
      message: textarea,
      dateT: new Date().toLocaleTimeString('fr-FR', { weekday: 'long', hour: '2-digit', minute: '2-digit' }),
    }
    // console.log(newTodo)

    const newUsers = [...users, newUser]
    setUsers(newUsers)
    setInput("")
    setTextarea("")

  }

  return (
    <>
      <div className="bg-amber-950 p-15">
        <div className="w-150 h-fit bg-amber-50 mx-auto p-5 rounded-xl">
          <div className="text-center ml-41 mb-5 ">
            <h1 className="flex font-bold text-5xl"> <MessageCircle /> Chat CN </h1>
          </div>
          <div>
            {
              users.length > 0 ? (
                users.map((user) => (
                  <Alert className="mb-1" key={user.id}>
                    <User2 />
                    <AlertTitle >{user.nom}</AlertTitle>
                    <AlertDescription className="justify-between flex">
                      <div>{user.message}</div>
                      <div className="flex gap-2 items-center"><Timer className="text-amber-950" />{user.dateT}</div>
                    </AlertDescription>
                  </Alert>
                ))
              ) : (
                <div>
                  <AlertDescription className="justify-between flex">
                    <div>
                      <ArchiveX  className="ml-60 w-17 h-17 text-amber-950" />
                      <p className="text-center ml-43">Aucun message pour le moment</p>
                    </div>
                  </AlertDescription>
                </div>
              )
            }
          </div>
          <div className="border-2 p-4 mt-4 rounded-3xl">
            <h1 className="text-center font-bold underline  text-2xl mb-3">New Message</h1>
            <FieldSet className="mb-3">
              <FieldGroup>
                <Field>
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="User Name..."
                    required
                  />
                </Field>
              </FieldGroup>
            </FieldSet>
            <FieldSet className="mb-3">
              <FieldGroup>
                <Field>
                  <Textarea
                    value={textarea}
                    onChange={(e) => setTextarea(e.target.value)}
                    placeholder="Message..."
                    className="resize-none"
                    required
                  />
                </Field>
              </FieldGroup>
            </FieldSet>
            <Button onClick={addTodo}>Envoyer</Button>


          </div>
        </div>
      </div>


    </>
  )
}

export default App
