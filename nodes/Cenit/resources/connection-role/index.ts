import type { INodeProperties } from 'n8n-workflow';

export const connectionRoleDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Connection Role"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Connection Role",
					"value": "GET Setup Connection Role",
					"action": "Returns a list of connection roles",
					"description": "Returns a list of connection roles you've previously created. The connection roles are returned in sorted order, with the most recent connection role appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/connection_role"
						}
					}
				},
				{
					"name": "POST Setup Connection Role",
					"value": "POST Setup Connection Role",
					"action": "Create or update a connection role",
					"description": "Creates or updates the specified connection role by setting the values of the parameters passed. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/connection_role"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/connection_role",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connection Role"
					],
					"operation": [
						"GET Setup Connection Role"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/connection_role",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connection Role"
					],
					"operation": [
						"POST Setup Connection Role"
					]
				}
			}
		},
];
