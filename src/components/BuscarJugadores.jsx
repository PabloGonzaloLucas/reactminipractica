import React, { Component } from 'react'
import TablaJugadores from './TablaJugadores'
import Global from '../Global'
import axios from 'axios'

export class BuscarJugadores extends Component {
    url = Global.url
    cajaNombre = React.createRef()
    selectEquipo= React.createRef()
    state = {
        buscaId : false,
        buscaNombre : false,
        nombre: "",
        idEquipo: 0,
        equipos: []
    }

    loadEquipos = () => {
        let request = "api/Equipos"
        axios.get(this.url+request).then(res => {
            this.setState({
                equipos: res.data
            })
        })
        console.log(this.state)
    }

    componentDidMount = () => {
        this.loadEquipos()
    }

    buscarJugador = (event) =>{
        event.preventDefault()
        let nombre = this.cajaNombre.current.value
        console.log(this.state)
        this.setState({
            buscaNombre : true,
            buscaId: false,
            nombre : nombre,
            idEquipo : 0
        })
        console.log("despues",this.state)
    }
  
    buscarIdEquipo= (event) =>{
        event.preventDefault()
        let idEquipo = this.selectEquipo.current.value
        console.log("idequipo"+idEquipo)
        this.setState({
            buscaNombre : false,
            buscaId: true,
            nombre : "",
            idEquipo : idEquipo
        })
        console.log("despues",this.state)
    }
    
    render() {
        return (
        <div>
            <h1>Buscar Jugadores</h1>
            <form>
                <label>Nombre de jugador</label><br />
                <input type="text" ref={this.cajaNombre}/><br />
                <button onClick={this.buscarJugador}>Buscar jugadores nombre</button><br /><br />
                <label>Nombre equipo</label><br />
                <select ref={this.selectEquipo}>
                    {
                        this.state.equipos.map((equipo,index) => {
                            return(<option value={equipo.idEquipo}>{equipo.nombre}</option>)
                        })
                    }
                </select>
                <br />
                <button onClick={this.buscarIdEquipo}>Buscar jugadores equipo</button>
            </form>
            
            {
                this.state.buscaNombre == true ?
                <TablaJugadores nombre={this.state.nombre}/>
                : this.state.buscaId == true &&
                <TablaJugadores idEquipo={this.state.idEquipo}/>
            }
        </div>
        )
    }
}

export default BuscarJugadores