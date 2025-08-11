import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { Button, Header, Modal } from '../components'
import { Logo } from '../assets/icons'

const Tables = () => {
  const [showModal, setShowModal] = useState(false);
  const [authorList, setAuthorList] = useState([
    { id: 1, img: Logo, username: "Esthera Jackson", email: "esthera@simmmple.com", role: "Manager Organization", employedTime: "14/06/21", status: true },
    { id: 2, img: Logo, username: "Esthera Jackson", email: "esthera@simmmple.com", role: "Manager Organization", employedTime: "14/06/21", status: false },
    { id: 3, img: Logo, username: "Alexa Liras", email: "alexa@simmmple.com", role: "Programmer Developer", employedTime: "14/06/21", status: false },
  ])
  const [img, setImg] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [employedTime, setEmployedTime] = useState('');
  const [status, setStatus] = useState('');
  const [editingId, setEditingId] = useState(null);

  function submit(e) {
    e.preventDefault();

    const newAuthor = {
      id: editingId || authorList.length + 1,
      img: img || Logo,
      username,
      email,
      role,
      employedTime,
      status: status.toLowerCase() === 'true' || status === '1' || status.toLowerCase() === 'online' ? true : false
    };

    if (editingId) {
      setAuthorList(authorList.map(author => author.id === editingId ? newAuthor : author));
    } else {
      setAuthorList([...authorList, newAuthor]);
    }

    resetForm();
  }

  function resetForm() {
    setShowModal(false);
    setImg('');
    setUsername('');
    setEmail('');
    setRole('');
    setEmployedTime('');
    setStatus('');
    setEditingId(null);
  }

  function handleEdit(author) {
    setEditingId(author.id);
    setImg(author.img);
    setUsername(author.username);
    setEmail(author.email);
    setRole(author.role);
    setEmployedTime(author.employedTime);
    setStatus(author.status ? 'true' : 'false');
    setShowModal(true);
  }

  function handleDelete(id) {
    setAuthorList(authorList.filter(author => author.id !== id));
  }

  return (
    <div className='bg-blue-950 w-full h-[100vh]  text-white'>
      <Navbar />
      <Header children1={"Tables"} children2={"Tables"} />
      <div className='pl-70  h-auto'>
        <div>
          <div className='flex justify-between pt-7'>
            <h1>Authors Table</h1>
            <button
              onClick={() => {
                resetForm();
                setShowModal(true);
              }}
              className='w-25 bg-[#0075ff] backdrop-blur-[120px] px-[7px] py-0 rounded-xl font-bold text-[9px] leading-[150%] text-center text-white'
            >
              Add Creators
            </button>
            <Modal show={showModal} setShow={setShowModal}>
              <form onSubmit={submit} className='flex flex-col gap-4'>
                <input
                  className='border-2 border-black rounded-[10px] h-10 pl-2 text-black'
                  type="text"
                  placeholder='Img URL'
                  value={img}
                  onChange={e => setImg(e.target.value)}
                />
                <input
                  className='border-2 border-black rounded-[10px] h-10 pl-2 text-black'
                  type="text"
                  placeholder='Name'
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  required
                />
                <input
                  className='border-2 border-black rounded-[10px] h-10 pl-2 text-black'
                  type="email"
                  placeholder='Email'
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
                <input
                  className='border-2 border-black rounded-[10px] h-10 pl-2 text-black'
                  type="text"
                  placeholder='Role'
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  required
                />
                <input
                  className='border-2 border-black rounded-[10px] h-10 pl-2 text-black'
                  type="text"
                  placeholder='Employed Time'
                  value={employedTime}
                  onChange={e => setEmployedTime(e.target.value)}
                  required
                />
                <input
                  className='border-2 border-black rounded-[10px] h-10 pl-2 text-black'
                  type="text"
                  placeholder='Status (true/false or online/offline)'
                  value={status}
                  onChange={e => setStatus(e.target.value)}
                  required
                />
                <Button classList={"w-74 h-10"} type="submit">{editingId ? 'Update' : 'Add'}</Button>
              </form>
            </Modal>
          </div>
          <div className='flex justify-between border-b-[#56577A] border-solid border-b-2'>
            <p className='font-medium text-[10px] leading-[150%] text-[#a0aec0]'>AUTHOR</p>
            <p></p>
            <p className='font-medium text-[10px] leading-[150%] text-[#a0aec0]'>FUNCTION</p>
            <p className='font-medium text-[10px] leading-[150%] text-[#a0aec0]'>STATUS</p>
            <p className='font-medium text-[10px] leading-[150%] text-[#a0aec0]'>EMPLOYED</p>
            <p></p>
          </div>
          {authorList.map(author => (
            <div key={author.id} className='flex justify-between border-b-[#56577A] border-solid border-b-2 p-5 items-center'>
              <div className='flex items-center gap-3'>
                <img src={author.img} width={40} height={40} alt={author.username} />
                <div>
                  <h1>{author.username}</h1>
                  <p>{author.email}</p>
                </div>
              </div>
              <div className='text-center'>
                <h1>{author.role.split(' ')[0]}</h1>
                <p>{author.role.split(' ').slice(1).join(' ')}</p>
              </div>
              <a className={`w-25 h-8 flex justify-center items-center rounded-full ${author.status ? 'bg-green-500' : 'bg-red-500'}`}>
                {author.status ? 'Online' : 'Offline'}
              </a>
              <h1>{author.employedTime}</h1>
              <div className='flex gap-2'>
                <a onClick={() => handleEdit(author)} className={"bg-blue-950 px-2 py-1 rounded cursor-pointer"}>Edit</a>
                <a onClick={() => handleDelete(author.id)} className={"bg-blue-950 px-2 py-1 rounded cursor-pointer"}>Delete</a>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default Tables