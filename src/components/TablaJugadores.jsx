import axios from 'axios'
import React, { Component } from 'react'
import Global from '../Global'

export class TablaJugadores extends Component {
    url = Global.url
    state = {
        jugadores : []
    }

    loadjugadores = () => {
        console.log("props", this.props)
        let request = ""
        if(this.props.nombre != "" && this.props.nombre != undefined){
            let nombre = this.props.nombre
            request = "api/Jugadores/BuscarJugadores/"+nombre
        }
        else if(this.props.idEquipo != 0){
            let idEquipo = this.props.idEquipo
            request = "api/Jugadores/JugadoresEquipos/"+idEquipo
        }
        else{
            this.setState({
                jugadores : []
            })
        }
        console.log(this.url+request)
        axios.get(this.url + request).then(res => {
            console.log(res.data)
            this.setState({
                jugadores: res.data
            })
        })

    }

    componentDidMount = () => {
        console.log("me renderizo")
        this.loadjugadores()
    }

    componentDidUpdate = (oldprops) => {
        console.log("me vuelvo a renderizar")
        if(oldprops.idEquipo != this.props.idEquipo){
            this.loadjugadores()
        }
        else if(oldprops.nombre != this.props.nombre){
            this.loadjugadores()
        }
    }
    render() {
        return (
        <div>
            <table className='table table-info' border={1}> 
                 <thead> 
                    <tr> 
                    <th>Imagen</th> 

                    <th>Nombre</th> 

                    <th>Posición</th> 

                    <th>Pais</th> 

                    </tr> 

                 </thead> 

                 <tbody> 
                    {
                        this.state.jugadores.map((jugador, index) => {
                            return(<tr>
                                    <td><img src={jugador.imagen} alt={jugador.nombre} style={{width:"300px", height:"300px"}}/></td>
                                    <td>{jugador.nombre}</td>
                                    <td>{jugador.posicion}</td>
                                    <td>{jugador.pais}</td>
                                </tr>)
                        })
                    }
                 </tbody> 

            </table> 

        </div>
        )
    }
}

export default TablaJugadores