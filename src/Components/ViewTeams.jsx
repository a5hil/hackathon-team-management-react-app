import React from 'react'
import NavBar from './NavBar'
import axios from 'axios'
import { useState, useEffect } from 'react'

const ViewTeams = () => {

    const [data, changeData] = useState([])

    const fetchData = () => {
        axios.post('http://localhost:3000/view-teams').then(
            (response) => {
                changeData(response.data)
            }
        ).catch(
            (error) => {
                console.log(error)
                alert("Error fetching data")
            }
        )
    }

    useEffect(
        () => {
            fetchData()
        }, []
    )

    return (
        <div>
            <NavBar />
            <h2 className="text-center p-5">View Teams</h2>
            <div className="container">
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th scope="col">Team ID</th>
                            <th scope="col">Team Name</th>
                            <th scope="col">Team Leader Name</th>
                            <th scope="col">Leader Email</th>
                            <th scope="col">Leader Phone</th>
                            <th scope="col">College Name</th>
                            <th scope="col">Number of Members</th>
                            <th scope="col">Project Title</th>
                            <th scope="col">Problem Statement</th>
                            <th scope="col">Technology Stack</th>
                            <th scope="col">Mentor Name</th>
                            <th scope="col">Registration Date</th>
                            <th scope="col">Station Number</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map(
                            (value, index) => {
                                return (
                                    <tr key={index}>
                                        <th scope="row">{value.teamId}</th>
                                        <td>{value.teamName}</td>
                                        <td>{value.teamLeaderName}</td>
                                        <td>{value.leaderEmail}</td>
                                        <td>{value.leaderPhone}</td>
                                        <td>{value.collegeName}</td>
                                        <td>{value.numberOfMembers}</td>
                                        <td>{value.projectTitle}</td>
                                        <td>{value.problemStatement}</td>
                                        <td>{value.technologyStack}</td>
                                        <td>{value.mentorName}</td>
                                        <td>{value.registrationDate}</td>
                                        <td>{value.stationNumber}</td>
                                    </tr>
                                )
                            }
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ViewTeams